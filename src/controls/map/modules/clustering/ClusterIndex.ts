import Supercluster from "supercluster";
import type { ICoordinates, IMapBounds, IPoint } from "../../interfaces";
import { ClusterPoint } from "./ClusterPoint";

export interface IClusterIndexParameters {
    points: IPoint[];
    /** Whether the point always stays on its own. */
    isExcluded: (point: IPoint) => boolean;
    radius: number;
    minPoints: number;
    maxPoints: number;
}

export interface IClusterSearchResult {
    clusters: ClusterPoint[];
    /** The points in the area that no cluster stands for. */
    singles: Set<IPoint>;
}

interface IPointProperties {
    point: IPoint;
}

type IndexFeature = ReturnType<Supercluster<IPointProperties>['getClusters']>[number];

//as close as the default tiles go
export const CLOSEST_SPLIT_ZOOM = 18;

//closer than any map zooms, so points on one spot never come apart
const MAX_ZOOM = 24;
//both libraries draw the world on tiles of this size, and the radius is measured on them
const TILE_SIZE = 256;

/** The clusters of a fixed set of points at every zoom level. */
export class ClusterIndex {
    private _points: IPoint[];
    private _excluded: IPoint[] = [];
    private _index: Supercluster<IPointProperties>;
    private _maxPoints: number;
    private _clusters = new Map<number, ClusterPoint>();

    constructor(parameters: IClusterIndexParameters) {
        this._points = [...parameters.points];
        this._maxPoints = parameters.maxPoints;
        const grouped: IPoint[] = [];
        for (const point of this._points) {
            (parameters.isExcluded(point) ? this._excluded : grouped).push(point);
        }
        this._index = new Supercluster<IPointProperties>({ radius: parameters.radius, minPoints: parameters.minPoints, extent: TILE_SIZE, maxZoom: MAX_ZOOM });
        this._index.load(grouped.map(point => ({ type: 'Feature', geometry: { type: 'Point', coordinates: [point.longitude, point.latitude] }, properties: { point } })));
    }

    public isOf(points: IPoint[]): boolean {
        return points.length === this._points.length && points.every((point, index) => point === this._points[index]);
    }

    public search(bounds: IMapBounds, zoom: number): IClusterSearchResult {
        const { north, south, east, west } = bounds;
        const clusters: ClusterPoint[] = [];
        const singles = new Set(this._excluded.filter(point => this._isInside(point, bounds)));
        for (const feature of this._index.getClusters([west, south, east, north], zoom).flatMap(feature => this._split(feature))) {
            const { properties, geometry } = feature;
            if ('cluster_id' in properties) {
                const [longitude, latitude] = geometry.coordinates;
                clusters.push(this._getCluster(properties.cluster_id, { latitude, longitude }));
            }
            else {
                singles.add(properties.point);
            }
        }
        return { clusters, singles };
    }

    /** The zoom level the cluster comes apart at. */
    public getSplitZoom(cluster: ClusterPoint): number {
        return this._index.getClusterExpansionZoom(cluster.clusterId);
    }

    private _split(feature: IndexFeature): IndexFeature[] {
        const { properties } = feature;
        if (!('cluster_id' in properties) || properties.point_count <= this._maxPoints) {
            return [feature];
        }
        //pins on one spot would cover each other
        if (this._index.getClusterExpansionZoom(properties.cluster_id) > CLOSEST_SPLIT_ZOOM) {
            return [feature];
        }
        return this._index.getChildren(properties.cluster_id).flatMap(child => this._split(child));
    }

    //one object per cluster, so a view that shows the same ones is told apart by identity
    private _getCluster(clusterId: number, coordinates: ICoordinates): ClusterPoint {
        let cluster = this._clusters.get(clusterId);
        if (!cluster) {
            cluster = new ClusterPoint({ clusterId, coordinates, points: this._index.getLeaves(clusterId, Infinity).map(leaf => leaf.properties.point) });
            this._clusters.set(clusterId, cluster);
        }
        return cluster;
    }

    private _isInside(coordinates: ICoordinates, { north, south, east, west }: IMapBounds): boolean {
        //a map can show the world more than once, or start in it anywhere
        const distanceFromWest = (((coordinates.longitude - west) % 360) + 360) % 360;
        return coordinates.latitude <= north && coordinates.latitude >= south && distanceFromWest <= east - west;
    }
}
