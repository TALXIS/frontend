import type { IMapModule } from "../../interfaces";
import { Clustering, IClusteringParameters } from "./Clustering";

export interface IClusteringModule extends IMapModule<'clustering'> { }

/** Draws points that overlap as one badge with their count, and only what is in view. */
export const createClusteringModule = (parameters: IClusteringParameters = {}): IClusteringModule => ({
    name: 'clustering',
    onLoad: map => new Clustering(map, parameters),
    onDestroy: clustering => (clustering as Clustering).destroy(),
});
