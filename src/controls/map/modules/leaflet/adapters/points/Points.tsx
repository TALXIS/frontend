import { useMemo } from "react";
import { createPortal } from "react-dom";
import { Marker } from "react-leaflet";
import { divIcon } from "leaflet";
import type { IPoint } from "../../../../interfaces";
import { IPointComponents as IUiPointComponents } from "../../../../ui/point";
import { MAP_UI_POINT_HEIGHT, MAP_UI_POINT_WIDTH } from "../../../../ui/point/styles";
import { Points as MapPoints } from "../../../../adapters/points";
import { hasPopup, IPopupComponents, Popup as MapPopup } from "../../../../adapters/popup";
import { IPopupComponents as IUiPopupComponents } from "../../ui/popup";
import { MapUi } from "../../../../ui";
import { LeafletUi } from "../../ui";

/** The popup a point opens. */
export interface IPointPopupComponents extends IPopupComponents {
    /** Leaflet's popup around the content. */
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
        {point => <LeafletPoint point={point} components={props.components?.point} />}
    </MapPoints>;
};

const LeafletPoint = (props: { point: IPoint; components?: IPointComponents }) => {
    const { point } = props;
    const element = useMemo(() => document.createElement('div'), []);
    //an empty className drops the white square Leaflet draws behind a div icon
    const icon = useMemo(() => divIcon({
        html: element,
        className: '',
        iconSize: [MAP_UI_POINT_WIDTH, MAP_UI_POINT_HEIGHT],
        iconAnchor: [MAP_UI_POINT_WIDTH / 2, MAP_UI_POINT_HEIGHT],
        popupAnchor: [0, -MAP_UI_POINT_HEIGHT],
    }), [element]);
    const popup = props.components?.popup;

    return <Marker position={[point.latitude, point.longitude]} icon={icon}>
        {hasPopup(point, popup) && <LeafletUi.Popup components={popup?.container}>
            <MapPopup components={popup} />
        </LeafletUi.Popup>}
        {createPortal(<MapUi.Point components={props.components} />, element)}
    </Marker>;
};
