import { useState } from "react";
import { useEventEmitter, useRerender } from "@core";
import { Anchor } from "../../../../adapters/anchor";
import { useMap, useMapModule } from "../../../../adapters/root/context";
import type { IViewportEvents } from "../../../../runtime/Viewport";
import type { IGeolocationComponents, IGeolocationEvents } from "../../Geolocation";
import { GeolocationUi } from "../../ui";
import { getMetersPerPixel } from "./getMetersPerPixel";

/** Props for `Map.Geolocation.UserLocation`. */
export interface IUserLocationProps {
    components?: IGeolocationComponents;
}

/** Draws a dot and its accuracy ring where the user is, once known. */
export const UserLocation = (props: IUserLocationProps) => {
    const { viewport } = useMap();
    const geolocation = useMapModule('geolocation');
    const { rerender } = useRerender();
    const [zoom, setZoom] = useState(() => viewport.getCurrentView()?.zoom);
    useEventEmitter<IGeolocationEvents>(geolocation.events, 'onUserLocationChanged', rerender);
    useEventEmitter<IViewportEvents>(viewport.events, 'onViewChanged', () => setZoom(viewport.getCurrentView()?.zoom));

    const userLocation = geolocation.getUserLocation();
    if (!userLocation) {
        return null;
    }
    return <Anchor coordinates={userLocation}>
        {zoom !== undefined && <GeolocationUi.Ring diameter={2 * userLocation.accuracy / getMetersPerPixel(userLocation.latitude, zoom)} components={props.components?.ring} />}
        <GeolocationUi.Dot components={props.components?.dot} />
    </Anchor>;
};
