import { useEffect, useRef } from "react";
import { useTheme } from "@theme";
import { useMapModule } from "../../../../../adapters/root/context";
import type { IMapAttachedLine } from "../../../../../interfaces";
import type { IMapPath } from "../../../Paths";

export interface ILineProps {
    path: IMapPath;
}

const DEFAULT_WEIGHT = 4;

/** Draws one path, in whichever library draws the map. */
export const Line = (props: ILineProps) => {
    const library = useMapModule('library');
    const { palette } = useTheme();
    const { points, color = palette.themePrimary, weight = DEFAULT_WEIGHT } = props.path;
    const attachedRef = useRef<IMapAttachedLine>();

    useEffect(() => {
        const attached = library.attachLine({ points, color, weight });
        attachedRef.current = attached;
        return () => {
            attachedRef.current = undefined;
            attached.detach();
        };
    }, []);

    useEffect(() => attachedRef.current?.setLine({ points, color, weight }), [points, color, weight]);

    return null;
};
