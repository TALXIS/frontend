import { useEffect } from "react";
import { AdvancedMarker, useAdvancedMarkerRef } from "@vis.gl/react-google-maps";
import type { IPoint } from "../../../../interfaces";
import { useEventEmitter, useRerender } from "@core";
import { useMapModule } from "../../../../adapters/root/context";
import { IPointComponents as IUiPointComponents } from "../../../../ui/point";
import { Points as MapPoints } from "../../../../adapters/points";
import { hasPopup, IPopupComponents, Popup as MapPopup } from "../../../../adapters/popup";
import type { IGoogleMapsEvents, IGoogleMaps } from "../../GoogleMaps";
import { IPopupComponents as IUiPopupComponents } from "../../ui/popup";
import { MapUi } from "../../../../ui";
import { GoogleMapsUi } from "../../ui";

/** The popup a point opens. */
export interface IPointPopupComponents extends IPopupComponents {
    /** Google's info window around the content. */
    container?: Partial<IUiPopupComponents>;
}

/** Replacements for a point, its pin and its popup. */
export interface IPointComponents extends Partial<IUiPointComponents> {
    popup?: IPointPopupComponents;
}

/** Replacements for a point's slots and its popup's. */
export interface IPointsComponents {
    point?: IPointComponents;
}

export interface IPointsProps {
    components?: IPointsComponents;
}

/** Draws a pin for each point of the map, with its popup. */
export const Points = (props: IPointsProps) => {
    return <MapPoints>
        {point => <GoogleMapsPoint point={point} components={props.components?.point} />}
    </MapPoints>;
};

const GoogleMapsPoint = (props: { point: IPoint; components?: IPointComponents }) => {
    const { point } = props;
    const googleMaps = useMapModule('library') as IGoogleMaps;
    const [markerRef, marker] = useAdvancedMarkerRef();
    const { rerender } = useRerender();
    useEventEmitter<IGoogleMapsEvents>(googleMaps.events, 'onPopupChanged', rerender);
    const popup = props.components?.popup;
    const isClickable = hasPopup(point, popup);

    //or it would open again as the point comes back
    useEffect(() => () => {
        if (googleMaps.getOpenPointId() === point.id) {
            googleMaps.closePopup();
        }
    }, []);

    return <>
        <AdvancedMarker ref={markerRef} position={{ lat: point.latitude, lng: point.longitude }} onClick={isClickable ? () => googleMaps.openPopup(point.id) : undefined}>
            <MapUi.Point components={props.components} />
        </AdvancedMarker>
        {isClickable && googleMaps.getOpenPointId() === point.id && <GoogleMapsUi.Popup anchor={marker} onClose={() => googleMaps.closePopup()} components={popup?.container}>
            <MapPopup components={popup} />
        </GoogleMapsUi.Popup>}
    </>;
};
