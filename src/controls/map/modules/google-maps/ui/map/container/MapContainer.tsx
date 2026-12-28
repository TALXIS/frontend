import { ColorScheme, Map as GoogleMapsMap } from "@vis.gl/react-google-maps";
import type { IGoogleMapRenderProps } from "../components";

/** A vis.gl Google map without its default controls, on which only the pins take clicks. */
export const MapContainer = (props: IGoogleMapRenderProps) => <GoogleMapsMap
    className={props.className}
    defaultCenter={{ lat: props.center.latitude, lng: props.center.longitude }}
    defaultZoom={props.zoom}
    minZoom={props.minZoom}
    maxZoom={props.maxZoom}
    mapId={props.mapId}
    colorScheme={props.colorScheme === 'dark' ? ColorScheme.DARK : ColorScheme.LIGHT}
    clickableIcons={false}
    disableDefaultUI>
    {props.children}
</GoogleMapsMap>;
