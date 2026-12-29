import { ReactNode, useEffect, useMemo, useRef } from "react";
import { createPortal } from "react-dom";
import { IRuntimeEvents, useEventEmitter, useRerender } from "@core";
import type { ICoordinates, IMapAttachedElement } from "../../interfaces";
import { MapUi } from "../../ui";
import type { IAnchorComponents } from "../../ui/anchor";
import { useMap } from "../root/context";

/** Props for `Map.Anchor`. */
export interface IAnchorProps {
    /** Where its children go. */
    coordinates: ICoordinates;
    /** Centred on the position; clicks pass through unless it sets `pointer-events`. */
    children: ReactNode;
    components?: Partial<IAnchorComponents>;
}

/** Draws its children at a position, in whichever library draws the map. */
export const Anchor = (props: IAnchorProps) => {
    const map = useMap();
    const { latitude, longitude } = props.coordinates;
    const { rerender } = useRerender();
    const attachedRef = useRef<IMapAttachedElement>();
    const element = useMemo(() => document.createElement('div'), []);
    useEventEmitter<IRuntimeEvents>(map.lifecycle.events, 'onStatusChanged', rerender);
    //the library has no map to attach to before that
    const isReady = map.lifecycle.getStatus() === 'ready';

    useEffect(() => {
        if (!isReady) {
            return;
        }
        const attached = map.modules.get('library').attachElement(element, { latitude, longitude });
        attachedRef.current = attached;
        return () => {
            attachedRef.current = undefined;
            attached.detach();
        };
    }, [isReady]);

    useEffect(() => attachedRef.current?.setCoordinates({ latitude, longitude }), [latitude, longitude]);

    return createPortal(<MapUi.Anchor components={props.components}>{props.children}</MapUi.Anchor>, element);
};
