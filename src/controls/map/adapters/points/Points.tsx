import { memo, ReactNode, useCallback } from "react";
import type { IDataProviderEventListeners, IRecord } from "@talxis/client-libraries";
import { useEventEmitter, useRerender } from "@core";
import type { IPoint } from "../../interfaces";
import type { IMapEvents } from "../../runtime/MapRuntime";
import { MapPointContext, useMap } from "../root/context";

//onRecordLoaded also follows a save and setRawData
const RECORD_EVENTS: (keyof IDataProviderEventListeners)[] = ['onRecordColumnValueChanged', 'onRecordLoaded'];

/** Props for `Map.Points`. */
export interface IPointsProps {
    /** Draws one point; what it returns can also read it with `useMapPoint()`. */
    children: (point: IPoint) => ReactNode;
}

/** Draws each point of the map, and again whenever its record changes. */
export const Points = (props: IPointsProps) => {
    const map = useMap();
    const { rerender } = useRerender();
    useEventEmitter<IMapEvents>(map.events, 'onPointsChanged', rerender);
    //one function for all, so only the points that changed are drawn again
    const onRenderPoint = useCallback((point: IPoint) => {
        const { onRender } = map.getDrawnPoint(point);
        return onRender ? onRender() : props.children(point);
    }, [map, props.children]);
    return <>{map.getPoints().map(point => <MapPoint key={point.id} point={point}>{onRenderPoint}</MapPoint>)}</>;
};

export interface IMapPointProps {
    point: IPoint;
    children: IPointsProps['children'];
}

/** Hands a point to what it draws, and draws it again whenever its record changes. */
export const MapPoint = memo((props: IMapPointProps) => {
    const { point } = props;
    const map = useMap();
    const { rerender } = useRerender();
    const onRecordChanged = (record: IRecord) => {
        if (record === point.getRecord()) {
            rerender();
        }
    };
    useEventEmitter<IDataProviderEventListeners>(map.provider, RECORD_EVENTS, onRecordChanged as IDataProviderEventListeners[keyof IDataProviderEventListeners]);
    return <MapPointContext.Provider value={point}>{props.children(point)}</MapPointContext.Provider>;
});

MapPoint.displayName = 'MapPoint';
