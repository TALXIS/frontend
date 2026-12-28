import { useEffect } from "react";
import { APIProvider, useMap as useGoogleMapsInstance } from "@vis.gl/react-google-maps";
import { useMap, useMapModule } from "../../../../adapters/root/context";
import { WORLD_VIEW } from "../../../../runtime/Viewport";
import type { IGoogleMaps } from "../../GoogleMaps";
import { IGoogleMapComponents } from "../../ui/map";
import { Markers, IMarkersComponents } from "../markers";
import { GoogleMapsUi } from "../../ui";

//Google's shared Map ID for development and demos
const DEMO_MAP_ID = 'DEMO_MAP_ID';

/** Replacements for the Google map's slots and its pins' slots. */
export interface IGoogleMapsComponents extends IMarkersComponents {
    map?: Partial<IGoogleMapComponents>;
}

export interface IGoogleMapsAdapterProps {
    components?: IGoogleMapsComponents;
}

/** Draws the map with Google Maps, a pin for each record, and its view. */
export const GoogleMapsAdapter = (props: IGoogleMapsAdapterProps) => {
    const googleMaps = useMapModule('library') as IGoogleMaps;
    const { map, ...markerComponents } = props.components ?? {};
    const { apiKey, mapId } = googleMaps.getParameters();
    const { min, max } = useMap().viewport.getZoomLimits();

    return <APIProvider apiKey={apiKey}>
        <GoogleMapsUi.Map defaultCenter={WORLD_VIEW.center} defaultZoom={WORLD_VIEW.zoom} minZoom={min} maxZoom={max} mapId={mapId ?? DEMO_MAP_ID} components={map}>
            <GoogleMapsInstance googleMaps={googleMaps} />
            <Markers components={markerComponents} />
        </GoogleMapsUi.Map>
    </APIProvider>;
};

//inside the Google map, where vis.gl hands out its instance
const GoogleMapsInstance = (props: { googleMaps: IGoogleMaps }) => {
    const instance = useGoogleMapsInstance();
    useEffect(() => instance ? props.googleMaps.setInstance(instance) : undefined, [instance]);
    //a click on the map closes the open popup, as on Leaflet
    useEffect(() => {
        const listener = instance?.addListener('click', () => props.googleMaps.closePopup());
        return () => listener?.remove();
    }, [instance]);
    return null;
};
