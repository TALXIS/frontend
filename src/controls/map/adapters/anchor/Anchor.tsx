import { ReactNode, useEffect, useMemo } from "react";
import { createPortal } from "react-dom";
import { IRuntimeEvents, useEventEmitter, useRerender } from "@core";
import type { IMapPoint } from "../../interfaces";
import { MapUi } from "../../ui";
import type { IAnchorComponents } from "../../ui/anchor";
import { useMap } from "../root/context";

/** Props for `Map.Anchor`. */
export interface IAnchorProps {
    point: IMapPoint;
    /** Centred on the point; clicks pass through unless it sets `pointer-events`. */
    children: ReactNode;
    components?: Partial<IAnchorComponents>;
}

/** Draws its children at a position, in whichever library draws the map. */
export const Anchor = (props: IAnchorProps) => {
    const map = useMap();
    const { latitude, longitude } = props.point;
    const { rerender } = useRerender();
    const element = useMemo(() => document.createElement('div'), []);
    useEventEmitter<IRuntimeEvents>(map.lifecycle.events, 'onStatusChanged', rerender);
    //the library has no map to attach to before that
    const isReady = map.lifecycle.getStatus() === 'ready';

    useEffect(() => {
        return isReady ? map.modules.get('library').attachElement(element, { latitude, longitude }) : undefined;
    }, [isReady, latitude, longitude]);

    return createPortal(<MapUi.Anchor components={props.components}>{props.children}</MapUi.Anchor>, element);
};
