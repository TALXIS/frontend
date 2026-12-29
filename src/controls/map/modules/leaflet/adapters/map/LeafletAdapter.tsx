import { useEffect } from "react";
import { useMap as useLeafletInstance } from "react-leaflet";
import { useResizeObserver } from "@core";
import { useMap, useMapModule } from "../../../../adapters/root/context";
import { WORLD_VIEW } from "../../../../runtime/Viewport";
import type { ILeaflet } from "../../Leaflet";
import { ILeafletMapComponents } from "../../ui/map";
import { IPointsComponents, Points } from "../points";
import { LeafletUi } from "../../ui";

/** Replacements for the Leaflet map's slots and its points' slots. */
export interface ILeafletComponents extends Partial<IPointsComponents> {
    map?: Partial<ILeafletMapComponents>;
}

export interface ILeafletAdapterProps {
    components?: ILeafletComponents;
}

/** Draws the map with Leaflet, a pin for each point, and its view. */
export const LeafletAdapter = (props: ILeafletAdapterProps) => {
    const leaflet = useMapModule('library') as ILeaflet;
    const { tileUrl, attribution } = leaflet.getTiles();
    const { min, max } = useMap().viewport.getZoomLimits();
    const { map, ...pointComponents } = props.components ?? {};

    return <LeafletUi.Map tileUrl={tileUrl} attribution={attribution} minZoom={min} maxZoom={max} defaultCenter={WORLD_VIEW.center} defaultZoom={WORLD_VIEW.zoom} components={map}>
        <LeafletInstance leaflet={leaflet} />
        <Points components={pointComponents} />
    </LeafletUi.Map>;
};

//inside the Leaflet map, where react-leaflet hands out its instance
const LeafletInstance = (props: { leaflet: ILeaflet }) => {
    const instance = useLeafletInstance();
    useEffect(() => props.leaflet.setInstance(instance), [instance]);
    //Leaflet follows the window's size, not its box's
    const observe = useResizeObserver(() => instance.invalidateSize());
    useEffect(() => observe(instance.getContainer()), [instance]);
    return null;
};
