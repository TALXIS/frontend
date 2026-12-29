import { MapContainer as LeafletMapContainer } from "react-leaflet";
import type { ILeafletMapRenderProps } from "../components";

/** A react-leaflet map container without its zoom buttons. */
export const MapContainer = (props: ILeafletMapRenderProps) => <LeafletMapContainer className={props.className} center={[props.center.latitude, props.center.longitude]} zoom={props.zoom} minZoom={props.minZoom} maxZoom={props.maxZoom} zoomControl={false}>{props.children}</LeafletMapContainer>;
