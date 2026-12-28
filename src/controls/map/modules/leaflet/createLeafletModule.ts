import leafletCss from "leaflet/dist/leaflet.css?inline";
import type { IMapModule } from "../../interfaces";
import { ILeafletParameters, Leaflet } from "./Leaflet";

export interface ILeafletModule extends IMapModule<'library'> { }

const LEAFLET_STYLE_ID = 'talxis-leaflet';

//needed to avoid the direct import of the css file
const addLeafletStyle = (): void => {
    if (document.getElementById(LEAFLET_STYLE_ID)) {
        return;
    }
    const style = document.createElement('style');
    style.id = LEAFLET_STYLE_ID;
    style.textContent = leafletCss;
    //first, so that the app's own styles win
    document.head.prepend(style);
};

/** Draws the map with Leaflet, over OpenStreetMap tiles unless told otherwise. */
export const createLeafletModule = (parameters: ILeafletParameters = {}): ILeafletModule => ({
    name: 'library',
    //the map's other modules may read the library as they load
    priority: -100,
    onLoad: map => {
        addLeafletStyle();
        return new Leaflet({ map, parameters });
    },
    onDestroy: leaflet => (leaflet as Leaflet).destroy(),
});
