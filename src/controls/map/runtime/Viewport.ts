import { EventEmitter } from "@talxis/client-libraries";
import type { IEventSubscriber } from "@core";
import type { ICoordinates, IMapBounds, IMapZoom } from "../interfaces";
import type { IMap } from "./MapRuntime";

export interface IMapView {
    center: ICoordinates;
    zoom: number;
}

export type IMapViewRequest =
    | IMapView
    | { bounds: IMapBounds; padding: number };

export interface IViewportEvents {
    /** Fires when the map has moved or zoomed, by the user or by `setView`. */
    onViewChanged: () => void;
}

export interface IViewportParameters {
    map: IMap;
    getZoomLimits: () => IMapZoom;
}

/** What a map shows until its view is first moved. */
export const WORLD_VIEW: IMapView = { center: { latitude: 20, longitude: 0 }, zoom: 2 };

//fitBounds on a single point collapses to the max zoom level, so it needs its own fixed zoom
const SINGLE_POINT_ZOOM = 15;
const BOUNDS_PADDING = 48;

/** Moves the map's view: to the points or wherever it is told. */
export class Viewport {
    private _events = new EventEmitter<IViewportEvents>();
    private _map: IMap;
    private _getZoomLimits: () => IMapZoom;
    private _stopListening: () => void;

    constructor(parameters: IViewportParameters) {
        this._map = parameters.map;
        this._getZoomLimits = parameters.getZoomLimits;
        this._stopListening = this._map.provider.addEventListener('onNewDataLoaded', () => this.fit());
    }

    public get events(): IEventSubscriber<IViewportEvents> {
        return this._events;
    }

    /** What the map shows now; `undefined` until it is drawn. */
    public getCurrentView(): IMapView | undefined {

        return this._map.modules.find('library')?.getView();
    }

    /** The area the map shows; `undefined` until it is drawn. */
    public getBounds(): IMapBounds | undefined {
        return this._map.modules.find('library')?.getBounds();
    }

    /** How far out and how close the user can zoom, for the library to keep to. */
    public getZoomLimits(): IMapZoom {
        return this._getZoomLimits();
    }

    /** Moves to the given view; does nothing until the library has drawn its map. */
    public setView(view: IMapViewRequest): void {
        this._map.modules.find('library')?.setView(view);
    }

    /** Called by the library whenever its map has moved or zoomed. */
    public notifyViewChanged(): void {
        this._events.dispatchEvent('onViewChanged');
    }

    /** Moves to the current records; does nothing while none has a position. */
    public fit(): void {
        const view = this._getPointsInView();
        if (view) {
            this.setView(view);
        }
    }

    public destroy(): void {
        this._stopListening();
        this._events.clearEventListeners();
    }

    private _getPointsInView(): IMapViewRequest | undefined {
        const points = this._map.provider.getRecords().flatMap(record => this._map.getPoint(record) ?? []);
        if (points.length === 0) {
            return undefined;
        }
        if (points.length === 1) {
            return { center: points[0], zoom: SINGLE_POINT_ZOOM };
        }
        return { bounds: this._getBounds(points), padding: BOUNDS_PADDING };
    }

    private _getBounds(points: ICoordinates[]): IMapBounds {
        const latitudes = points.map(point => point.latitude);
        const longitudes = points.map(point => point.longitude);
        return { north: Math.max(...latitudes), south: Math.min(...latitudes), east: Math.max(...longitudes), west: Math.min(...longitudes) };
    }
}
