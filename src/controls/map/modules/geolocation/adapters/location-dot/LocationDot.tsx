import { useEventEmitter, useRerender } from "@core";
import { Anchor } from "../../../../adapters/anchor";
import { useMapModule } from "../../../../adapters/root/context";
import type { IGeolocationEvents } from "../../Geolocation";
import { GeolocationUi } from "../../ui";
import type { ILocationDotComponents } from "../../ui/location-dot";

/** Props for `Map.Geolocation.LocationDot`. */
export interface ILocationDotProps {
    components?: Partial<ILocationDotComponents>;
}

/** Draws a dot where the user is; nothing until that is known. */
export const LocationDot = (props: ILocationDotProps) => {
    const geolocation = useMapModule('geolocation');
    const { rerender } = useRerender();
    useEventEmitter<IGeolocationEvents>(geolocation.events, 'onUserLocationChanged', rerender);
    const userLocation = geolocation.getUserLocation();

    return userLocation ? <Anchor point={userLocation}>
        <GeolocationUi.LocationDot components={props.components} />
    </Anchor> : null;
};
