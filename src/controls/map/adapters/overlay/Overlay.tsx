import { MapUi } from "../../ui";
import type { IOverlayProps } from "../../ui/overlay";

/** Holds its children in a corner of the map, the same in every library. */
export const Overlay = (props: IOverlayProps) => <MapUi.Overlay {...props} />;
