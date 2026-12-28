import type { IMapModule } from "../../interfaces";
import { Geolocation, IGeolocationParameters } from "./Geolocation";

export interface IGeolocationModule extends IMapModule<'geolocation'> { }

/** Shows where the user is, once they have allowed the browser to tell. */
export const createGeolocationModule = (parameters: IGeolocationParameters = {}): IGeolocationModule => ({
    name: 'geolocation',
    onLoad: map => new Geolocation(map, parameters),
    onDestroy: geolocation => (geolocation as Geolocation).destroy(),
});
