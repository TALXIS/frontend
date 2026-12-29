import { divIcon, marker, polyline, type LatLngTuple, type Map as LeafletMap } from "leaflet";
import { EventEmitter } from "@talxis/client-libraries";
import type { IEventSubscriber } from "@core";
import type { ICoordinates, IMapAttachedElement, IMapAttachedLine, IMapBounds, IMapLibrary, IMapLine } from "../../interfaces";
import type { IMap } from "../../runtime/MapRuntime";
import type { IMapView, IMapViewRequest, Viewport } from "../../runtime/Viewport";

export interface ILeafletParameters {
    /** The tile URL template; OpenStreetMap's by default. */
    tileUrl?: string;
    /** The attribution the tiles require; OpenStreetMap's by default. */
    attribution?: string;
}

export interface ILeafletEvents {
    /** Fires once Leaflet has drawn the map, with its instance. */
    onInstanceReady: (instance: LeafletMap) => void;
}

/** The tiles a Leaflet map is drawn over. */
export interface ILeafletTiles {
    tileUrl: string;
    attribution: string;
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
    private _resolveInstanceReady?: () => void;

    constructor(parameters: ILeafletConstructorParameters) {
        this._viewport = parameters.map.viewport;
        this._parameters = parameters.parameters;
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

    public getBounds(): IMapBounds | undefined {
        const bounds = this._instance?.getBounds();
        return bounds && { north: bounds.getNorth(), south: bounds.getSouth(), east: bounds.getEast(), west: bounds.getWest() };
    }

    public setView(view: IMapViewRequest): void {
        if (!this._instance) {
            return;
        }
        //an animated zoom ends on a timer that throws once the map is removed
        if ('bounds' in view) {
            const { north, south, east, west } = view.bounds;
            this._instance.fitBounds([[south, west], [north, east]], { padding: [view.padding, view.padding], animate: false });
            return;
        }
        this._instance.setView([view.center.latitude, view.center.longitude], view.zoom, { animate: false });
    }

    public attachElement(element: HTMLElement, coordinates: ICoordinates): IMapAttachedElement {
        //an empty className drops the white square Leaflet draws behind a div icon
        const icon = divIcon({ html: element, className: '', iconSize: [0, 0] });
        const attached = marker([coordinates.latitude, coordinates.longitude], { icon, interactive: false, keyboard: false, zIndexOffset: UNDER_PINS });
        attached.addTo(this._instance!);
        return {
            setCoordinates: ({ latitude, longitude }) => { attached.setLatLng([latitude, longitude]); },
            detach: () => { attached.remove(); },
        };
    }

    public attachLine(line: IMapLine): IMapAttachedLine {
        const attached = polyline(this._toLatLngs(line.points), { color: line.color, weight: line.weight, interactive: false });
        attached.addTo(this._instance!);
        return {
            setLine: ({ points, color, weight }) => {
                attached.setLatLngs(this._toLatLngs(points));
                attached.setStyle({ color, weight });
            },
            detach: () => { attached.remove(); },
        };
    }

    public getTiles(): ILeafletTiles {
        return {
            tileUrl: this._parameters.tileUrl ?? OPEN_STREET_MAP_TILES,
            attribution: this._parameters.attribution ?? OPEN_STREET_MAP_ATTRIBUTION,
        };
    }

    public setInstance(instance: LeafletMap): () => void {
        this._instance = instance;
        instance.on('move', this._onMove);
        this._viewport.fit();
        this.events.dispatchEvent('onInstanceReady', instance);
        this._resolveInstanceReady?.();
        return () => {
            instance.off('move', this._onMove);
            if (this._instance === instance) {
                this._instance = undefined;
            }
        };
    }

    public destroy(): void {
        this.events.clearEventListeners();
    }

    private _toLatLngs(points: ICoordinates[]): LatLngTuple[] {
        return points.map(({ latitude, longitude }) => [latitude, longitude]);
    }

    private _onMove = (): void => this._viewport.notifyViewChanged();
}
