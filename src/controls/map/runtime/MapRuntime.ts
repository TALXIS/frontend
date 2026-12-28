import { IDataProvider, IRecord } from "@talxis/client-libraries";
import { HookRegistry, IRuntime, IServiceRegistry, Runtime, RuntimeStatus, ServiceRegistry } from "@core";
import type { IDatasetControl } from "@controls/dataset-control/runtime/interfaces";
import type { IMapFieldMapping, IMapHooks, IMapModule, IMapModuleLocator, IMapModuleMap, IMapPoint, IMapProps, IMapSurface, MapSurfacesHook } from "../interfaces";
import { IMapViewRequest, Viewport } from "./Viewport";

/** What the map's modules provide; each module adds its own entry. */
export interface IMapServiceMap { }

export type IMapServiceRegistry = IServiceRegistry<IMapServiceMap>;

/** Where the provider's records sit and where the view goes, whatever draws them. */
export interface IMap extends IRuntime {
    readonly hooks: IMapHooks;
    readonly services: IMapServiceRegistry;
    readonly datasetControl: IDatasetControl;
    /** Where the records come from. */
    readonly provider: IDataProvider;
    /** Asks the library to move its map to the pins. */
    readonly viewport: Viewport;
    /** The loaded modules, by name; `library` is always among them. */
    readonly modules: IMapModuleLocator;
    /** The columns a pin's position comes from; throws until `onLoad` has returned them. */
    getFieldMapping(): IMapFieldMapping;
    /** Where the record's pin goes; `undefined` when its position is not a number. */
    getPoint(record: IRecord): IMapPoint | undefined;
    /** Whether any current record has a position. */
    hasPins(): boolean;
    /** What the modules draw on the map. */
    getSurfaces(): IMapSurface[];
}

export interface IMapRuntimeParameters {
    /** The DatasetControl the map is inside; its provider is the map's. */
    datasetControl: IDatasetControl;
    getProps: () => IMapProps;
}

export class MapRuntime extends Runtime<IMapModuleMap, IMap> implements IMap {
    public readonly hooks = {
        surfaces: new HookRegistry<MapSurfacesHook>(),
    };
    public readonly services = new ServiceRegistry<IMapServiceMap>();
    private _getProps: () => IMapProps;
    private _datasetControl: IDatasetControl;
    private _provider: IDataProvider;
    private _viewport: Viewport;
    private _fieldMapping?: IMapFieldMapping;
    private _defaultView?: IMapViewRequest;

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

    public getPoint(record: IRecord): IMapPoint | undefined {
        if (!this._fieldMapping) {
            return undefined;
        }
        const { latitude, longitude } = this._fieldMapping;
        try {
            const lat = this._toNumber(record.getValue(latitude));
            const lng = this._toNumber(record.getValue(longitude));
            return isNaN(lat) || isNaN(lng) ? undefined : { latitude: lat, longitude: lng };
        }
        catch (error) {
            console.warn(`Failed to read the position of record ${record.getRecordId()}:`, error);
            return undefined;
        }
    }

    public hasPins(): boolean {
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
        this.lifecycle.events.addEventListener('onStatusChanged', this._onStatusChanged);
    }

    protected onDestroy(): void {
        this._viewport.destroy();
        this.services.destroy();
    }

    private _onStatusChanged = (status: RuntimeStatus): void => {
        if (status === 'ready' && this._defaultView && !this.hasPins()) {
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
