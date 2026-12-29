import { EventEmitter } from "@talxis/client-libraries";
import type { IEventSubscriber } from "@core";
import type { IMapAttachedElement, IMapAttachedLine, IMapLibrary, IMapLine, IMapPoint } from "../../interfaces";
import type { IMap } from "../../runtime/MapRuntime";
import type { IMapView, IMapViewRequest, Viewport } from "../../runtime/Viewport";

export interface IGoogleMapsParameters {
    /** A Google Maps JavaScript API key. */
    apiKey: string;
    /** The Map ID from Google Cloud's Map management; Google's `DEMO_MAP_ID` when left out. */
    mapId?: string;
}

export interface IGoogleMapsEvents {
    /** Fires once Google Maps has drawn the map, with its instance. */
    onInstanceReady: (instance: google.maps.Map) => void;
    /** Fires when a pin's popup opens or closes, with the open popup's record id. */
    onPopupChanged: (recordId: string | undefined) => void;
}

/** The map drawn with Google Maps; it is the map's `library` module. */
export interface IGoogleMaps extends IMapLibrary {
    readonly events: IEventSubscriber<IGoogleMapsEvents>;
    /** `undefined` until Google Maps has drawn the map. */
    getInstance(): google.maps.Map | undefined;
    getParameters(): IGoogleMapsParameters;
    /** @returns Unsets `instance`. */
    setInstance(instance: google.maps.Map): () => void;
    /** The record whose pin's popup is open; one at a time, as Leaflet keeps it. */
    getOpenRecordId(): string | undefined;
    openPopup(recordId: string): void;
    closePopup(): void;
}

export interface IGoogleMapsConstructorParameters {
    map: IMap;
    parameters: IGoogleMapsParameters;
}

const UNDER_PINS = -1;

export class GoogleMaps implements IGoogleMaps {
    public readonly events = new EventEmitter<IGoogleMapsEvents>();
    private _viewport: Viewport;
    private _parameters: IGoogleMapsParameters;
    private _instance?: google.maps.Map;
    private _openRecordId?: string;
    private _resolveInstanceReady?: () => void;

    constructor(parameters: IGoogleMapsConstructorParameters) {
        this._viewport = parameters.map.viewport;
        this._parameters = parameters.parameters;
        parameters.map.lifecycle.waitUntil(new Promise<void>(resolve => this._resolveInstanceReady = resolve));
    }

    public getInstance(): google.maps.Map | undefined {
        return this._instance;
    }

    public getView(): IMapView | undefined {
        const center = this._instance?.getCenter();
        const zoom = this._instance?.getZoom();
        return center && zoom !== undefined ? { center: { latitude: center.lat(), longitude: center.lng() }, zoom } : undefined;
    }

    public setView(view: IMapViewRequest): void {
        if (!this._instance) {
            return;
        }
        if ('bounds' in view) {
            this._instance.fitBounds(view.bounds, view.padding);
            return;
        }
        this._instance.setCenter(this._toLatLng(view.center));
        this._instance.setZoom(view.zoom);
    }

    public attachElement(element: HTMLElement, point: IMapPoint): IMapAttachedElement {
        let position = this._toLatLng(point);
        let marker: google.maps.marker.AdvancedMarkerElement | undefined;
        let isDetached = false;
        const attach = async () => {
            const { AdvancedMarkerElement } = await google.maps.importLibrary('marker');
            if (!isDetached) {
                marker = new AdvancedMarkerElement({ map: this._instance, position, content: element, zIndex: UNDER_PINS });
            }
        };
        attach();
        return {
            setPoint: point => {
                position = this._toLatLng(point);
                if (marker) {
                    marker.position = position;
                }
            },
            detach: () => {
                isDetached = true;
                if (marker) {
                    marker.map = null;
                }
            },
        };
    }

    public attachLine(line: IMapLine): IMapAttachedLine {
        const attached = new google.maps.Polyline({ map: this._instance, clickable: false, ...this._toPolylineOptions(line) });
        return {
            setLine: line => attached.setOptions(this._toPolylineOptions(line)),
            detach: () => attached.setMap(null),
        };
    }

    public getParameters(): IGoogleMapsParameters {
        return this._parameters;
    }

    public setInstance(instance: google.maps.Map): () => void {
        this._instance = instance;
        const boundsListener = instance.addListener('bounds_changed', () => this._viewport.notifyViewChanged());
        this._viewport.fit();
        this.events.dispatchEvent('onInstanceReady', instance);
        this._resolveInstanceReady?.();
        return () => {
            boundsListener.remove();
            if (this._instance === instance) {
                this._instance = undefined;
            }
        };
    }

    public getOpenRecordId(): string | undefined {
        return this._openRecordId;
    }

    public openPopup(recordId: string): void {
        this._setOpenRecordId(recordId);
    }

    public closePopup(): void {
        this._setOpenRecordId(undefined);
    }

    public destroy(): void {
        this.events.clearEventListeners();
    }

    private _setOpenRecordId(recordId: string | undefined): void {
        if (this._openRecordId === recordId) {
            return;
        }
        this._openRecordId = recordId;
        this.events.dispatchEvent('onPopupChanged', recordId);
    }

    private _toPolylineOptions(line: IMapLine): google.maps.PolylineOptions {
        return { path: line.points.map(point => this._toLatLng(point)), strokeColor: line.color, strokeWeight: line.weight };
    }

    private _toLatLng(point: IMapPoint): google.maps.LatLngLiteral {
        return { lat: point.latitude, lng: point.longitude };
    }
}
