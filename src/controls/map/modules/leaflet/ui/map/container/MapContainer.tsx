import { MapContainer as LeafletMapContainer } from "react-leaflet";
import type { ILeafletMapRenderProps } from "../components";

/** A react-leaflet map container. */
export const MapContainer = (props: ILeafletMapRenderProps) => <LeafletMapContainer className={props.className} center={[props.center.latitude, props.center.longitude]} zoom={props.zoom} minZoom={props.minZoom} maxZoom={props.maxZoom}>{props.children}</LeafletMapContainer>;
