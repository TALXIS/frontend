import { createElement } from "react";
import { EventEmitter } from "@talxis/client-libraries";
import { HOOK_PRIORITY, type IEventSubscriber, type RuntimeStatus } from "@core";
import type { IMapPoint, IMapSurface } from "../../interfaces";
import type { IMap } from "../../runtime/MapRuntime";
import { LocationDot } from "./adapters/location-dot";
import type { ILocationDotComponents } from "./ui/location-dot";

/** The replaceable pieces of what the module draws, by the part they belong to. */
export interface IGeolocationComponents {
    locationDot?: Partial<ILocationDotComponents>;
}

export interface IGeolocationParameters {
    /** Asks for the user's location once the map is ready, and moves there unless it has pins; defaults to `true`. */
    enableLocateOnLoad?: boolean;
    /** Draws a dot where the user is, once known; defaults to `true`. */
    enableLocationDot?: boolean;
    components?: IGeolocationComponents;
}

export interface IGeolocationEvents {
    /** Fires when the browser has told where the user is. */
    onUserLocationChanged: (userLocation: IMapPoint) => void;
}

/** The `geolocation` module: where the user is, and moving the map there. */
export interface IGeolocation {
    readonly events: IEventSubscriber<IGeolocationEvents>;
    /** The last known location; `undefined` until the user has allowed it. */
    getUserLocation(): IMapPoint | undefined;
    /** Asks the browser where the user is and keeps the answer; rejects when it does not tell. */
    locate(): Promise<IMapPoint>;
    /** Locates the user and moves the map there; rejects when the browser does not tell. */
    showUserLocation(): Promise<void>;
}

const USER_LOCATION_ZOOM = 11;

export class Geolocation implements IGeolocation {
    private _events = new EventEmitter<IGeolocationEvents>();
    private _map: IMap;
    private _parameters: IGeolocationParameters;
    private _userLocation?: IMapPoint;

    constructor(map: IMap, parameters: IGeolocationParameters) {
        this._map = map;
        this._parameters = parameters;
        if (parameters.enableLocationDot ?? true) {
            map.hooks.surfaces.add(this._onSurfaces, HOOK_PRIORITY.module);
        }
        if (parameters.enableLocateOnLoad ?? true) {
            map.lifecycle.events.addEventListener('onStatusChanged', this._onStatusChanged);
        }
    }

    public get events(): IEventSubscriber<IGeolocationEvents> {
        return this._events;
    }

    public getUserLocation(): IMapPoint | undefined {
        return this._userLocation;
    }

    public async locate(): Promise<IMapPoint> {
        const { coords } = await new Promise<GeolocationPosition>((resolve, reject) => navigator.geolocation.getCurrentPosition(resolve, reject));
        const userLocation = { latitude: coords.latitude, longitude: coords.longitude };
        this._userLocation = userLocation;
        this._events.dispatchEvent('onUserLocationChanged', userLocation);
        return userLocation;
    }

    public async showUserLocation(): Promise<void> {
        this._moveTo(await this.locate());
    }

    public destroy(): void {
        this._events.clearEventListeners();
    }

    private _moveTo(point: IMapPoint): void {
        const currentZoom = this._map.viewport.getCurrentView()?.zoom ?? 0;
        this._map.viewport.setView({ center: point, zoom: Math.max(currentZoom, USER_LOCATION_ZOOM) });
    }

    private async _locateOnLoad(): Promise<void> {
        try {
            const userLocation = await this.locate();
            //pins may have arrived while the user was being asked
            if (!this._map.hasPins()) {
                this._moveTo(userLocation);
            }
        }
        catch {
            //a user who declines keeps the view
        }
    }

    private _onStatusChanged = (status: RuntimeStatus): void => {
        if (status === 'ready') {
            this._locateOnLoad();
        }
    };

    private _onSurfaces = (surfaces: IMapSurface[]): void => {
        surfaces.push({ key: 'geolocation', onRender: () => createElement(LocationDot, { components: this._parameters.components?.locationDot }) });
    };
}

declare module "../../interfaces" {
    interface IMapModuleMap {
        /** Where the user is. */
        geolocation: IGeolocation;
    }
}
