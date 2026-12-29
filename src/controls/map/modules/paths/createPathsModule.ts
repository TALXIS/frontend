import type { IMapModule } from "../../interfaces";
import { IPathsParameters, Paths } from "./Paths";

export interface IPathsModule extends IMapModule<'paths'> { }

/** Draws the lines its store returns, under the pins. */
export const createPathsModule = (parameters: IPathsParameters): IPathsModule => ({
    name: 'paths',
    onLoad: map => new Paths(map, parameters),
    onDestroy: paths => (paths as Paths).destroy(),
});
