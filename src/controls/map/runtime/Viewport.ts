import { EventEmitter } from "@talxis/client-libraries";
import type { IEventSubscriber } from "@core";
import type { IMapBounds, IMapPoint } from "../interfaces";
import type { IMap } from "./MapRuntime";

export interface IMapView {
    center: IMapPoint;
    zoom: number;
}

export type IMapViewRequest =
    | IMapView
    | { bounds: IMapBounds; padding: number };

export interface IViewportEvents {
    /** Fires when the view should move, for the library to move its map. */
    onViewRequested: (request: IMapViewRequest) => void;
}

export interface IViewportParameters {
    map: IMap;
}

/** What a map shows until its view is first moved. */
export const WORLD_VIEW: IMapView = { center: { latitude: 20, longitude: 0 }, zoom: 2 };

//fitBounds on a single point collapses to the max zoom level, so it needs its own fixed zoom
const SINGLE_POINT_ZOOM = 15;
const BOUNDS_PADDING = 48;
const USER_LOCATION_ZOOM = 11;

/** Moves the map's view: to the pins, to the user or wherever it is told. */
export class Viewport {
    private _events = new EventEmitter<IViewportEvents>();
    private _map: IMap;
    private _stopListening: () => void;

    constructor(parameters: IViewportParameters) {
        this._map = parameters.map;
        this._stopListening = this._map.provider.addEventListener('onNewDataLoaded', () => this.fit());
    }

    public get events(): IEventSubscriber<IViewportEvents> {
        return this._events;
    }

    /** What the map shows now; `undefined` until it is drawn. */
    public getCurrentView(): IMapView | undefined {
        return this._map.modules.find('library')?.getView();
    }

    /** Moves to the given view; does nothing until the library has drawn its map. */
    public setView(view: IMapViewRequest): void {
        this._events.dispatchEvent('onViewRequested', view);
    }

    /** Moves to the current records; does nothing while none has a position. */
    public fit(): void {
        const view = this._getRecordsInView();
        if (view) {
            this.setView(view);
        }
    }

    /** Asks the browser where the user is and moves there; rejects when it does not tell. */
    public async showUserLocation(): Promise<void> {
        const { coords } = await new Promise<GeolocationPosition>((resolve, reject) => navigator.geolocation.getCurrentPosition(resolve, reject));
        this.setView({ center: { latitude: coords.latitude, longitude: coords.longitude }, zoom: USER_LOCATION_ZOOM });
    }

    public destroy(): void {
        this._stopListening();
        this._events.clearEventListeners();
    }

    private _getRecordsInView(): IMapViewRequest | undefined {
        const points = this._map.provider.getRecords().flatMap(record => this._map.getPoint(record) ?? []);
        if (points.length === 0) {
            return undefined;
        }
        if (points.length === 1) {
            return { center: points[0], zoom: SINGLE_POINT_ZOOM };
        }
        return { bounds: this._getBounds(points), padding: BOUNDS_PADDING };
    }

    private _getBounds(points: IMapPoint[]): IMapBounds {
        const latitudes = points.map(point => point.latitude);
        const longitudes = points.map(point => point.longitude);
        return { north: Math.max(...latitudes), south: Math.min(...latitudes), east: Math.max(...longitudes), west: Math.min(...longitudes) };
    }
}
