import type { ICoordinates, IPoint } from "../../interfaces";
import { Point } from "../../runtime/Point";
import type { IMapCluster } from "./Clustering";

export interface IClusterPointParameters {
    /** The cluster's id in the index it comes from. */
    clusterId: number;
    coordinates: ICoordinates;
    points: IPoint[];
}

export class ClusterPoint extends Point implements IMapCluster {
    public readonly clusterId: number;
    public readonly points: IPoint[];

    constructor(parameters: IClusterPointParameters) {
        super({ id: `cluster-${parameters.clusterId}`, ...parameters.coordinates });
        this.clusterId = parameters.clusterId;
        this.points = parameters.points;
    }
}
