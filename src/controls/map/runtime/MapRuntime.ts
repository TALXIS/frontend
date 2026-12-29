import { EventEmitter, IDataProvider, IRecord } from "@talxis/client-libraries";
import { HookRegistry, IEventSubscriber, IRuntime, IServiceRegistry, Runtime, RuntimeStatus, ServiceRegistry } from "@core";
import type { IDatasetControl } from "@controls/dataset-control/runtime/interfaces";
import type { ICoordinates, IDrawnPoint, IMapFieldMapping, IMapHooks, IMapModule, IMapModuleLocator, IMapModuleMap, IMapProps, IMapSurface, IPoint, MapPointHook, MapPointsHook, MapSurfacesHook } from "../interfaces";
import { IMapViewRequest, Viewport } from "./Viewport";

/** What the map's modules provide; each module adds its own entry. */
export interface IMapServiceMap { }

export type IMapServiceRegistry = IServiceRegistry<IMapServiceMap>;

export interface IMapEvents {
    /** Fires when the map has other points, or the provider has loaded new data. */
    onPointsChanged: () => void;
}

/** Where the provider's records sit and where the view goes, whatever draws them. */
export interface IMap extends IRuntime {
    readonly events: IEventSubscriber<IMapEvents>;
    readonly hooks: IMapHooks;
    readonly services: IMapServiceRegistry;
    readonly datasetControl: IDatasetControl;
    /** Where the records come from. */
    readonly provider: IDataProvider;
    /** Asks the library to move its map to the points. */
    readonly viewport: Viewport;
    /** The loaded modules, by name; `library` is always among them. */
    readonly modules: IMapModuleLocator;
    /** The columns a point's position comes from; throws until `onLoad` has returned them. */
    getFieldMapping(): IMapFieldMapping;
    /** The record's point; `undefined` when its position is not a number. */
    getPoint(record: IRecord): IPoint | undefined;
    /** The points the map draws, after the hooks. */
    getPoints(): IPoint[];
    /** Asks the hooks again which points to draw; does nothing while the provider loads. */
    refreshPoints(): void;
    /** Draws a point with `onRender`, unless a hook draws it another way. */
    drawPoint(point: IPoint, onRender: IDrawnPoint['onRender']): JSX.Element | null;
    /** Whether any current record has a position. */
    hasPoints(): boolean;
    /** What the modules draw on the map. */
    getSurfaces(): IMapSurface[];
}

export interface IMapRuntimeParameters {
    /** The DatasetControl the map is inside; its provider is the map's. */
    datasetControl: IDatasetControl;
    getProps: () => IMapProps;
}

export class MapRuntime extends Runtime<IMapModuleMap, IMap> implements IMap {
    public readonly events = new EventEmitter<IMapEvents>();
    public readonly hooks = {
        points: new HookRegistry<MapPointsHook>({ onChange: () => this.refreshPoints() }),
        point: new HookRegistry<MapPointHook>(),
        surfaces: new HookRegistry<MapSurfacesHook>(),
    };
    public readonly services = new ServiceRegistry<IMapServiceMap>();
    private _getProps: () => IMapProps;
    private _datasetControl: IDatasetControl;
    private _provider: IDataProvider;
    private _viewport: Viewport;
    private _fieldMapping?: IMapFieldMapping;
    private _defaultView?: IMapViewRequest;
    private _pointsByRecord = new WeakMap<IRecord, IPoint>();
    private _recordPoints = new Map<IRecord, IPoint>();
    private _points: IPoint[] = [];
    private _removers: (() => void)[] = [];

    constructor(parameters: IMapRuntimeParameters) {
        super();
        this._getProps = parameters.getProps;
        this._datasetControl = parameters.datasetControl;
        this._provider = parameters.datasetControl.provider;
        this._viewport = new Viewport({ map: this, getZoomLimits: () => this._getProps().zoom ?? {} });
    }

    public get datasetControl(): IDatasetControl {
        return this._datasetControl;
    }

    public get provider(): IDataProvider {
        return this._provider;
    }

    public get viewport(): Viewport {
        return this._viewport;
    }

    public getFieldMapping(): IMapFieldMapping {
        if (!this._fieldMapping) {
            throw new Error('The map has no field mapping until its onLoad has returned one.');
        }
        return this._fieldMapping;
    }

    public getPoint(record: IRecord): IPoint | undefined {
        const coordinates = this._readCoordinates(record);
        if (!coordinates) {
            return undefined;
        }
        const id = record.getRecordId();
        const current = this._pointsByRecord.get(record);
        if (current?.id === id && current.latitude === coordinates.latitude && current.longitude === coordinates.longitude) {
            return current;
        }
        const point: IPoint = { id, ...coordinates, getRecord: () => record };
        this._pointsByRecord.set(record, point);
        return point;
    }

    public getPoints(): IPoint[] {
        return this._points;
    }

    public refreshPoints(): void {
        //a loading provider has no records, and the drawn points stay until it has
        if (!this._fieldMapping || this.lifecycle.isDestroyed() || this._provider.isLoading()) {
            return;
        }
        const points = this._getPointsToDraw();
        if (points.length !== this._points.length || points.some((point, index) => point !== this._points[index])) {
            this._setPoints(points);
        }
    }

    public drawPoint(point: IPoint, onRender: IDrawnPoint['onRender']): JSX.Element | null {
        const drawn: IDrawnPoint = { point, onRender };
        this.hooks.point.apply(drawn);
        return drawn.onRender();
    }

    public hasPoints(): boolean {
        return this._provider.getRecords().some(record => this.getPoint(record));
    }

    public getSurfaces(): IMapSurface[] {
        const surfaces: IMapSurface[] = [];
        this.hooks.surfaces.apply(surfaces);
        return surfaces;
    }

    protected getModules(): IMapModule[] {
        return this._getProps().modules;
    }

    protected async onInit(): Promise<void> {
        if (!this.modules.find('library')) {
            throw new Error('Map needs a library module: use Map.GoogleMaps.Root or Map.Leaflet.Root, or give a library module of your own and draw its map as a child.');
        }
        const { fieldMapping, defaultView } = await this._getProps().onLoad(this);
        this._assertColumnsLoaded(fieldMapping);
        this._fieldMapping = fieldMapping;
        this._defaultView = defaultView;
        this._points = this._getPointsToDraw();
        this._removers.push(
            this._provider.addEventListener('onNewDataLoaded', this._onNewDataLoaded),
            this._provider.addEventListener('onRecordColumnValueChanged', this._onRecordChanged),
            this._provider.addEventListener('onRecordLoaded', this._onRecordChanged),
        );
        this.lifecycle.events.addEventListener('onStatusChanged', this._onStatusChanged);
    }

    protected onDestroy(): void {
        this._removers.forEach(remove => remove());
        this._viewport.destroy();
        this.events.clearEventListeners();
        this.services.destroy();
    }

    private _readCoordinates(record: IRecord): ICoordinates | undefined {
        if (!this._fieldMapping) {
            return undefined;
        }
        try {
            const latitude = this._toNumber(record.getValue(this._fieldMapping.latitude));
            const longitude = this._toNumber(record.getValue(this._fieldMapping.longitude));
            return isNaN(latitude) || isNaN(longitude) ? undefined : { latitude, longitude };
        }
        catch (error) {
            console.warn(`Failed to read the position of record ${record.getRecordId()}:`, error);
            return undefined;
        }
    }

    private _getPointsToDraw(): IPoint[] {
        const recordPoints = new Map<IRecord, IPoint>();
        for (const record of this._provider.getRecords()) {
            //reading every position again would slow down each move of the map
            const point = this._recordPoints.get(record) ?? this.getPoint(record);
            if (point) {
                recordPoints.set(record, point);
            }
        }
        this._recordPoints = recordPoints;
        const points = [...recordPoints.values()];
        this.hooks.points.apply(points);
        return points;
    }

    private _setPoints(points: IPoint[]): void {
        this._points = points;
        this.events.dispatchEvent('onPointsChanged');
    }

    private _onNewDataLoaded = (): void => {
        this._recordPoints.clear();
        this._setPoints(this._getPointsToDraw());
    };

    private _onRecordChanged = (record: IRecord): void => {
        if (this.getPoint(record) !== this._recordPoints.get(record)) {
            this._recordPoints.delete(record);
            this.refreshPoints();
        }
    };

    private _onStatusChanged = (status: RuntimeStatus): void => {
        if (status === 'ready' && this._defaultView && !this.hasPoints()) {
            this._viewport.setView(this._defaultView);
        }
    };

    private _assertColumnsLoaded(fieldMapping: IMapFieldMapping): void {
        const columns = this._provider.getColumnsMap();
        const missing = [fieldMapping.latitude, fieldMapping.longitude].filter(columnName => !columns[columnName]);
        if (missing.length > 0) {
            throw new Error(`The map's position columns are not loaded: ${missing.join(', ')}. Add them to the provider's columns, marked isPersistent so that every view keeps them.`);
        }
    }

    private _toNumber(value: unknown): number {
        return typeof value === 'number' ? value : parseFloat(String(value));
    }
}
