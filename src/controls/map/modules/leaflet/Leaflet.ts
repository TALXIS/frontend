import { divIcon, marker, type Map as LeafletMap } from "leaflet";
import { EventEmitter } from "@talxis/client-libraries";
import type { IEventSubscriber } from "@core";
import type { IMapLibrary, IMapPoint } from "../../interfaces";
import type { IMap } from "../../runtime/MapRuntime";
import type { IMapView, IMapViewRequest, Viewport } from "../../runtime/Viewport";

export interface ILeafletParameters {
    /** The tile URL template; OpenStreetMap's by default. */
    tileUrl?: string;
    /** The attribution the tiles require; OpenStreetMap's by default. */
    attribution?: string;
    /** The closest zoom the tiles are served at; 18 by default. */
    maxZoom?: number;
}

export interface ILeafletEvents {
    /** Fires once Leaflet has drawn the map, with its instance. */
    onInstanceReady: (instance: LeafletMap) => void;
}

/** The tiles a Leaflet map is drawn over. */
export interface ILeafletTiles {
    tileUrl: string;
    attribution: string;
    maxZoom?: number;
}

/** The map drawn with Leaflet; it is the map's `library` module. */
export interface ILeaflet extends IMapLibrary {
    readonly events: IEventSubscriber<ILeafletEvents>;
    /** `undefined` until Leaflet has drawn the map. */
    getInstance(): LeafletMap | undefined;
    getTiles(): ILeafletTiles;
    /** @returns Unsets `instance`. */
    setInstance(instance: LeafletMap): () => void;
}

export interface ILeafletConstructorParameters {
    map: IMap;
    parameters: ILeafletParameters;
}

const OPEN_STREET_MAP_TILES = 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png';
const OPEN_STREET_MAP_ATTRIBUTION = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors';
//Leaflet stacks its markers by their height on the screen
const UNDER_PINS = -10000;

export class Leaflet implements ILeaflet {
    public readonly events = new EventEmitter<ILeafletEvents>();
    private _viewport: Viewport;
    private _parameters: ILeafletParameters;
    private _instance?: LeafletMap;
    private _stopListening: () => void;
    private _resolveInstanceReady?: () => void;

    constructor(parameters: ILeafletConstructorParameters) {
        this._viewport = parameters.map.viewport;
        this._parameters = parameters.parameters;
        this._stopListening = this._viewport.events.addEventListener('onViewRequested', this._onViewRequested);
        parameters.map.lifecycle.waitUntil(new Promise<void>(resolve => this._resolveInstanceReady = resolve));
    }

    public getInstance(): LeafletMap | undefined {
        return this._instance;
    }

    public getView(): IMapView | undefined {
        if (!this._instance) {
            return undefined;
        }
        const { lat, lng } = this._instance.getCenter();
        return { center: { latitude: lat, longitude: lng }, zoom: this._instance.getZoom() };
    }

    public attachElement(element: HTMLElement, point: IMapPoint): () => void {
        //an empty className drops the white square Leaflet draws behind a div icon
        const icon = divIcon({ html: element, className: '', iconSize: [0, 0] });
        const attached = marker([point.latitude, point.longitude], { icon, interactive: false, keyboard: false, zIndexOffset: UNDER_PINS });
        attached.addTo(this._instance!);
        return () => attached.remove();
    }

    public getTiles(): ILeafletTiles {
        return {
            tileUrl: this._parameters.tileUrl ?? OPEN_STREET_MAP_TILES,
            attribution: this._parameters.attribution ?? OPEN_STREET_MAP_ATTRIBUTION,
            maxZoom: this._parameters.maxZoom,
        };
    }

    public setInstance(instance: LeafletMap): () => void {
        this._instance = instance;
        this._viewport.fit();
        this.events.dispatchEvent('onInstanceReady', instance);
        this._resolveInstanceReady?.();
        return () => {
            if (this._instance === instance) {
                this._instance = undefined;
            }
        };
    }

    public destroy(): void {
        this._stopListening();
        this.events.clearEventListeners();
    }

    //an animated zoom ends on a timer that throws once the map is removed
    private _onViewRequested = (request: IMapViewRequest): void => {
        if (!this._instance) {
            return;
        }
        if ('bounds' in request) {
            const { north, south, east, west } = request.bounds;
            this._instance.fitBounds([[south, west], [north, east]], { padding: [request.padding, request.padding], animate: false });
            return;
        }
        this._instance.setView([request.center.latitude, request.center.longitude], request.zoom, { animate: false });
    };
}
