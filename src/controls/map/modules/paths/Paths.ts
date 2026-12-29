import { createElement } from "react";
import { EventEmitter } from "@talxis/client-libraries";
import { HOOK_PRIORITY, type IEventSubscriber, type RuntimeStatus } from "@core";
import type { ICoordinates, IMapSurface } from "../../interfaces";
import type { IMap } from "../../runtime/MapRuntime";
import { Lines } from "./adapters/lines";
import { PATHS_LABELS } from "./labels";

/** A line on the map. */
export interface IMapPath {
    /** Tells the paths apart; the same id after a reload updates the line already drawn. */
    id: string;
    /** The stops the line goes through, from start to end; at least two. */
    points: ICoordinates[];
    /** A CSS colour, by hex or `rgb()`; the theme's primary when left out. */
    color?: string;
    /** The line's width in pixels; 4 when left out. */
    weight?: number;
}

/** Where the paths come from. */
export interface IPathsStore {
    /** Called once the map is ready, and again whenever the provider has loaded new data. */
    loadPaths(): Promise<IMapPath[]>;
}

export interface IPathsParameters {
    /** Called once per mount; the map's provider has the filters and records. */
    createStore: (map: IMap) => IPathsStore;
}

export interface IPathsEvents {
    /** Fires when the store has returned the paths. */
    onPathsChanged: (paths: IMapPath[]) => void;
}

/** The `paths` module: the lines its store returned. */
export interface IPaths {
    readonly events: IEventSubscriber<IPathsEvents>;
    /** The paths on the map; empty until the store has first returned them. */
    getPaths(): IMapPath[];
    /** Asks the store again; rejects when it fails, after the user has been told. */
    reload(): Promise<void>;
}

export class Paths implements IPaths {
    private _events = new EventEmitter<IPathsEvents>();
    private _map: IMap;
    private _store: IPathsStore;
    private _paths: IMapPath[] = [];
    private _lastLoadId = 0;
    private _stopListening: () => void;

    constructor(map: IMap, parameters: IPathsParameters) {
        this._map = map;
        this._store = parameters.createStore(map);
        map.hooks.surfaces.add(this._onSurfaces, HOOK_PRIORITY.module);
        map.lifecycle.events.addEventListener('onStatusChanged', this._onStatusChanged);
        this._stopListening = map.provider.addEventListener('onNewDataLoaded', this._onNewDataLoaded);
    }

    public get events(): IEventSubscriber<IPathsEvents> {
        return this._events;
    }

    public getPaths(): IMapPath[] {
        return this._paths;
    }

    public async reload(): Promise<void> {
        const title = this._map.datasetControl.getLabels(PATHS_LABELS).get('paths.loadFailed');
        await this._map.execute(() => this._load(), { loading: { show: false }, error: { title } });
    }

    public destroy(): void {
        this._lastLoadId++;
        this._stopListening();
        this._events.clearEventListeners();
    }

    private async _load(): Promise<void> {
        const loadId = ++this._lastLoadId;
        const isOutdated = () => loadId !== this._lastLoadId;
        try {
            const paths = await this._store.loadPaths();
            if (!isOutdated()) {
                this._paths = paths;
                this._events.dispatchEvent('onPathsChanged', paths);
            }
        }
        catch (error) {
            if (!isOutdated()) {
                throw error;
            }
        }
    }

    private _onStatusChanged = (status: RuntimeStatus): void => {
        if (status === 'ready') {
            this.reload();
        }
    };

    private _onNewDataLoaded = (): void => {
        if (this._map.lifecycle.getStatus() === 'ready') {
            this.reload();
        }
    };

    private _onSurfaces = (surfaces: IMapSurface[]): void => {
        surfaces.push({ key: 'paths', onRender: () => createElement(Lines) });
    };
}

declare module "../../interfaces" {
    interface IMapModuleMap {
        /** The lines on the map. */
        paths: IPaths;
    }
}
