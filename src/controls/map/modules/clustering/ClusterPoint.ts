import type { ICoordinates, IPoint } from "../../interfaces";
import type { IMapCluster } from "./Clustering";

export interface IClusterPointParameters {
    /** The cluster's id in the index it comes from. */
    clusterId: number;
    coordinates: ICoordinates;
    points: IPoint[];
}

export class ClusterPoint implements IMapCluster {
    public readonly id: string;
    public readonly clusterId: number;
    public readonly latitude: number;
    public readonly longitude: number;
    public readonly points: IPoint[];

    constructor(parameters: IClusterPointParameters) {
        this.id = `cluster-${parameters.clusterId}`;
        this.clusterId = parameters.clusterId;
        this.latitude = parameters.coordinates.latitude;
        this.longitude = parameters.coordinates.longitude;
        this.points = parameters.points;
    }

    public getRecord(): undefined {
        return undefined;
    }
}
