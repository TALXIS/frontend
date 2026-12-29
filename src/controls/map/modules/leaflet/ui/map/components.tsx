import { TileLayer } from "./tile-layer";
import { MapContainer } from "./container";
import type { ICoordinates } from "../../../../interfaces";

/** What the Leaflet map is handed. */
export interface ILeafletMapRenderProps {
    className: string;
    /** Where the view starts. */
    center: ICoordinates;
    zoom: number;
    minZoom?: number;
    /** The tiles' own when left out. */
    maxZoom?: number;
    /** The tiles and what is drawn inside the map, where its hooks work. */
    children?: React.ReactNode;
}

/** What the tiles are handed. */
export interface ITileLayerRenderProps {
    url: string;
    attribution: string;
    /** The closest zoom the tiles are served at. */
    maxZoom: number;
}

/** The replaceable pieces of the Leaflet map. */
export interface ILeafletMapComponents {
    /** Defaults to `Map.Leaflet.Ui.Map.Container`. */
    onRender: (props: ILeafletMapRenderProps) => JSX.Element | null;
    /** The tiles under the pins; defaults to `Map.Leaflet.Ui.Map.TileLayer`. */
    onRenderTileLayer: (props: ITileLayerRenderProps) => JSX.Element | null;
}

/** The defaults for {@link ILeafletMapComponents}. */
export const LeafletMapComponents: ILeafletMapComponents = {
    onRender: props => <MapContainer {...props} />,
    onRenderTileLayer: props => <TileLayer {...props} />,
};
