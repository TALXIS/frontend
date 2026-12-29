import { createElement } from "react";
import { EventEmitter } from "@talxis/client-libraries";
import { HOOK_PRIORITY, type IEventSubscriber, type RuntimeStatus } from "@core";
import type { IPopupComponents } from "../../adapters/popup";
import type { ICoordinates, IDrawnPoint, IMapBounds, IPoint } from "../../interfaces";
import type { IMap } from "../../runtime/MapRuntime";
import type { IPaths } from "../paths";
import { Cluster } from "./adapters/cluster";
import { CLOSEST_SPLIT_ZOOM, ClusterIndex } from "./ClusterIndex";
import { ClusterPoint } from "./ClusterPoint";
import type { IBadgeComponents } from "./ui/badge";
import type { IContainerComponents } from "./ui/container";
import type { IPopupComponents as IUiPopupComponents } from "./ui/popup";

/** Points drawn as one badge, in the middle of them; it has no record of its own. */
export interface IMapCluster extends IPoint {
    /** The points it stands for. */
    points: IPoint[];
}

/** The popup of a cluster that does not split. */
export interface IClusterPopupComponents extends Partial<IUiPopupComponents> {
    /** Each record's card; takes what a point's `popup` does. */
    record?: IPopupComponents;
}

/** The replaceable pieces of what the module draws, by the part they belong to. */
export interface IClusteringComponents {
    /** The box around the badge, which the popup points at. */
    container?: Partial<IContainerComponents>;
    /** Says how many records are there, and opens them. */
    badge?: Partial<IBadgeComponents>;
    popup?: IClusterPopupComponents;
}

/** How many points one badge stands for. */
export interface IClusterPoints {
    /** Fewer points than this keep their own pins; 2 when left out. */
    min?: number;
    /** A larger group is drawn as several badges, unless its points share one spot; no limit when left out. */
    max?: number;
}

export interface IClusteringParameters {
    /** How close in pixels two points are drawn as one; 40 when left out. */
    radius?: number;
    /** How many points one badge stands for. */
    points?: IClusterPoints;
    /** Replacements for the badge's slots and its popup's. */
    components?: IClusteringComponents;
}

export interface IClusteringEvents {
    /** Fires when a cluster's popup opens or closes, with the open one. */
    onOpenClusterChanged: (cluster: IMapCluster | undefined) => void;
}

/** The `clustering` module: the points now drawn as one. */
export interface IClustering {
    readonly events: IEventSubscriber<IClusteringEvents>;
    /** The clusters in view. */
    getClusters(): IMapCluster[];
    /** Zooms in until the cluster splits, or opens its popup when it does not. */
    openCluster(cluster: IMapCluster): void;
    /** The cluster whose popup is open. */
    getOpenCluster(): IMapCluster | undefined;
    /** Closes the open popup. */
    closeCluster(): void;
}

const DEFAULT_RADIUS = 40;
const DEFAULT_MIN_POINTS = 2;
//a share of the view, so a pin whose tip is just outside still shows
const BOUNDS_MARGIN = 0.2;

export class Clustering implements IClustering {
    private _events = new EventEmitter<IClusteringEvents>();
    private _map: IMap;
    private _parameters: IClusteringParameters;
    private _index?: ClusterIndex;
    private _clusters: ClusterPoint[] = [];
    private _openCluster?: IMapCluster;
    private _removers: (() => void)[] = [];

    constructor(map: IMap, parameters: IClusteringParameters) {
        this._map = map;
        this._parameters = parameters;
        //after every other hook, so a badge never counts a point one of them removed
        map.hooks.points.add(this._onPoints, Number.MAX_SAFE_INTEGER);
        map.hooks.point.add(this._onPoint, HOOK_PRIORITY.module);
        map.lifecycle.events.addEventListener('onStatusChanged', this._onStatusChanged);
        this._removers.push(map.viewport.events.addEventListener('onViewChanged', this._onViewChanged));
    }

    public get events(): IEventSubscriber<IClusteringEvents> {
        return this._events;
    }

    public getClusters(): IMapCluster[] {
        return this._clusters;
    }

    public openCluster(cluster: IMapCluster): void {
        const drawn = this._clusters.find(other => other === cluster);
        if (!this._index || !drawn) {
            return;
        }
        const { viewport } = this._map;
        const splitZoom = this._index.getSplitZoom(drawn);
        if (splitZoom <= Math.min(CLOSEST_SPLIT_ZOOM, viewport.getZoomLimits().max ?? CLOSEST_SPLIT_ZOOM)) {
            viewport.setView({ center: cluster, zoom: splitZoom });
        }
        else {
            this._setOpenCluster(cluster);
        }
    }

    public getOpenCluster(): IMapCluster | undefined {
        return this._openCluster;
    }

    public closeCluster(): void {
        this._setOpenCluster(undefined);
    }

    public destroy(): void {
        this._removers.forEach(remove => remove());
        this._events.clearEventListeners();
    }

    private _onPoints = (points: IPoint[]): void => {
        if (this._map.lifecycle.getStatus() !== 'ready') {
            //the view is not known yet, and drawing every point until it is would be slow
            points.length = 0;
            return;
        }
        const bounds = this._map.viewport.getBounds();
        const view = this._map.viewport.getCurrentView();
        if (!bounds || !view) {
            return;
        }
        if (!this._index?.isOf(points)) {
            this._index = this._createIndex(points);
        }
        const { clusters, singles } = this._index.search(this._widen(bounds), view.zoom);
        const drawn = points.filter(point => singles.has(point));
        points.length = 0;
        [...drawn, ...clusters].forEach(point => points.push(point));
        this._setClusters(clusters);
    };

    private _createIndex(points: IPoint[]): ClusterIndex {
        const stops = new Set(this._getPaths()?.getPaths().flatMap(path => path.points.map(this._toKey)));
        return new ClusterIndex({
            points,
            isExcluded: point => !point.getRecord() || stops.has(this._toKey(point)),
            radius: this._parameters.radius ?? DEFAULT_RADIUS,
            minPoints: this._parameters.points?.min ?? DEFAULT_MIN_POINTS,
            maxPoints: this._parameters.points?.max ?? Infinity,
        });
    }

    private _getPaths(): IPaths | undefined {
        return this._map.modules.find('paths');
    }

    private _toKey = ({ latitude, longitude }: ICoordinates): string => `${latitude}|${longitude}`;

    private _widen({ north, south, east, west }: IMapBounds): IMapBounds {
        const height = (north - south) * BOUNDS_MARGIN;
        //a view over the date line has its east edge west of its west edge
        const eastEdge = east < west ? east + 360 : east;
        const width = (eastEdge - west) * BOUNDS_MARGIN;
        return { north: north + height, south: south - height, east: eastEdge + width, west: west - width };
    }

    private _setClusters(clusters: ClusterPoint[]): void {
        this._clusters = clusters;
        if (this._openCluster && !clusters.some(cluster => cluster === this._openCluster)) {
            this.closeCluster();
        }
    }

    private _setOpenCluster(cluster: IMapCluster | undefined): void {
        if (this._openCluster === cluster) {
            return;
        }
        this._openCluster = cluster;
        this._events.dispatchEvent('onOpenClusterChanged', cluster);
    }

    private _onStatusChanged = (status: RuntimeStatus): void => {
        if (status !== 'ready') {
            return;
        }
        const paths = this._getPaths();
        if (paths) {
            this._removers.push(paths.events.addEventListener('onPathsChanged', this._onPathsChanged));
        }
        this._map.refreshPoints();
    };

    private _onViewChanged = (): void => {
        this.closeCluster();
        this._map.refreshPoints();
    };

    private _onPathsChanged = (): void => {
        this._index = undefined;
        this._map.refreshPoints();
    };

    private _onPoint = (drawn: IDrawnPoint): void => {
        const { point } = drawn;
        if (point instanceof ClusterPoint) {
            drawn.onRender = () => createElement(Cluster, { cluster: point, components: this._parameters.components });
        }
    };
}

declare module "../../interfaces" {
    interface IMapModuleMap {
        /** The points drawn as one. */
        clustering: IClustering;
    }
}
