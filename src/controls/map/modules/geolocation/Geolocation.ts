import { createElement } from "react";
import { EventEmitter } from "@talxis/client-libraries";
import { HOOK_PRIORITY, type IEventSubscriber, type RuntimeStatus } from "@core";
import type { IRibbonCommand } from "@controls/ribbon";
import type { ICoordinates, IMapSurface } from "../../interfaces";
import type { IMap } from "../../runtime/MapRuntime";
import { UserLocation } from "./adapters/user-location";
import { GEOLOCATION_LABELS } from "./labels";
import type { IDotComponents } from "./ui/dot";
import type { IRingComponents } from "./ui/ring";

/** Where the user is, as the browser tells it. */
export interface IUserLocation extends ICoordinates {
    /** How far off it may be, in metres. */
    accuracy: number;
}

/** The replaceable pieces of what the module draws, by the part they belong to. */
export interface IGeolocationComponents {
    /** The circle the user is somewhere inside of. */
    ring?: Partial<IRingComponents>;
    /** Marks where the user is. */
    dot?: Partial<IDotComponents>;
}

export interface IGeolocationParameters {
    /** Asks for the user's location once the map is ready, and moves there unless it has points; defaults to `true`. */
    enableLocateOnLoad?: boolean;
    /** Draws a dot and its accuracy ring where the user is; defaults to `true`. */
    enableLocationDot?: boolean;
    /** Adds Go to my location to the ribbon of the DatasetControl; defaults to `true`. */
    enableLocationButton?: boolean;
    components?: IGeolocationComponents;
}

export interface IGeolocationEvents {
    /** Fires when the user has moved, and with `undefined` once they take the permission back. */
    onUserLocationChanged: (userLocation: IUserLocation | undefined) => void;
}

/** The `geolocation` module: where the user is, and moving the map there. */
export interface IGeolocation {
    readonly events: IEventSubscriber<IGeolocationEvents>;
    /** The live location; `undefined` while the user has not allowed it. */
    getUserLocation(): IUserLocation | undefined;
    /** Asks where the user is and follows them from then on; rejects when not told. */
    locate(): Promise<IUserLocation>;
    /** Locates the user and moves the map there; rejects when the browser does not tell. */
    showUserLocation(): Promise<void>;
}

const USER_LOCATION_ZOOM = 11;

export class Geolocation implements IGeolocation {
    private _events = new EventEmitter<IGeolocationEvents>();
    private _map: IMap;
    private _parameters: IGeolocationParameters;
    private _userLocation?: IUserLocation;
    private _watchId?: number;
    private _isDestroyed = false;
    private _removeCommandsHook?: () => void;

    constructor(map: IMap, parameters: IGeolocationParameters) {
        this._map = map;
        this._parameters = parameters;
        if (parameters.enableLocationDot ?? true) {
            map.hooks.surfaces.add(this._onSurfaces, HOOK_PRIORITY.module);
        }
        if (parameters.enableLocationButton ?? true) {
            this._removeCommandsHook = map.datasetControl.ribbon.hooks.commands.add(this._addCommands, HOOK_PRIORITY.module);
        }
        map.lifecycle.events.addEventListener('onStatusChanged', this._onStatusChanged);
    }

    public get events(): IEventSubscriber<IGeolocationEvents> {
        return this._events;
    }

    public getUserLocation(): IUserLocation | undefined {
        return this._userLocation;
    }

    public async locate(): Promise<IUserLocation> {
        const position = await new Promise<GeolocationPosition>((resolve, reject) => navigator.geolocation.getCurrentPosition(resolve, reject));
        const userLocation = this._toUserLocation(position);
        this._setUserLocation(userLocation);
        this._startWatching();
        return userLocation;
    }

    public async showUserLocation(): Promise<void> {
        this._moveTo(this._userLocation ?? await this.locate());
    }

    public destroy(): void {
        this._isDestroyed = true;
        this._stopWatching();
        if (this._removeCommandsHook) {
            this._removeCommandsHook();
            this._map.datasetControl.ribbon.reload();
        }
        this._events.clearEventListeners();
    }

    //only once allowed: a watch would ask for the permission too
    private _startWatching(): void {
        if (this._watchId === undefined && !this._isDestroyed) {
            this._watchId = navigator.geolocation.watchPosition(this._onPositionChanged, this._onWatchFailed, { enableHighAccuracy: true });
        }
    }

    private _stopWatching(): void {
        if (this._watchId !== undefined) {
            navigator.geolocation.clearWatch(this._watchId);
            this._watchId = undefined;
        }
    }

    private _setUserLocation(userLocation: IUserLocation | undefined): void {
        this._userLocation = userLocation;
        this._events.dispatchEvent('onUserLocationChanged', userLocation);
    }

    private _toUserLocation({ coords }: GeolocationPosition): IUserLocation {
        return { latitude: coords.latitude, longitude: coords.longitude, accuracy: coords.accuracy };
    }

    private _onPositionChanged = (position: GeolocationPosition): void => this._setUserLocation(this._toUserLocation(position));

    private _onWatchFailed = (error: GeolocationPositionError): void => {
        //the browser goes on by itself after any other error
        if (error.code === error.PERMISSION_DENIED) {
            this._stopWatching();
            this._setUserLocation(undefined);
        }
    };

    private _moveTo(coordinates: ICoordinates): void {
        const currentZoom = this._map.viewport.getCurrentView()?.zoom ?? 0;
        this._map.viewport.setView({ center: coordinates, zoom: Math.max(currentZoom, USER_LOCATION_ZOOM) });
    }

    private async _locateOnLoad(): Promise<void> {
        try {
            const userLocation = await this.locate();
            //points may have arrived while the user was being asked
            if (!this._map.hasPoints()) {
                this._moveTo(userLocation);
            }
        }
        catch {
            //a user who declines keeps the view
        }
    }

    private _onStatusChanged = (status: RuntimeStatus): void => {
        if (status !== 'ready') {
            return;
        }
        if (this._removeCommandsHook) {
            this._map.datasetControl.ribbon.reload();
        }
        if (this._parameters.enableLocateOnLoad ?? true) {
            this._locateOnLoad();
        }
    };

    private _addCommands = (commands: IRibbonCommand[]): void => {
        commands.push({
            id: 'showUserLocation',
            label: this._map.datasetControl.getLabels(GEOLOCATION_LABELS).get('geolocation.goToMyLocation'),
            icon: { name: 'Location' },
            disabled: this._map.lifecycle.getStatus() !== 'ready',
            onExecute: () => this._onLocationButtonClicked(),
        });
    };

    private async _onLocationButtonClicked(): Promise<void> {
        const title = this._map.datasetControl.getLabels(GEOLOCATION_LABELS).get('geolocation.locateFailed');
        await this._map.execute(() => this.showUserLocation(), { loading: { show: false }, error: { title, rethrow: false } });
    }

    private _onSurfaces = (surfaces: IMapSurface[]): void => {
        surfaces.push({ key: 'geolocation', onRender: () => createElement(UserLocation, { components: this._parameters.components }) });
    };
}

declare module "../../interfaces" {
    interface IMapModuleMap {
        /** Where the user is. */
        geolocation: IGeolocation;
    }
}
