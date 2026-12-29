import { ReactNode, useMemo } from "react";
import { getClassNames } from "@core";
import { IOverlayComponents, OverlayComponents } from "./components";
import { getOverlayStyles } from "./styles";

export type OverlayPosition = 'topLeft' | 'topRight' | 'bottomLeft' | 'bottomRight';

export interface IOverlayProps {
    /** The corner of the map it sits in; `topRight` by default. */
    position?: OverlayPosition;
    className?: string;
    children?: ReactNode;
    /** Replacements for its slots. */
    components?: Partial<IOverlayComponents>;
}

/** Holds its children in a corner of the map, clear of what the libraries draw there. */
export const Overlay = (props: IOverlayProps) => {
    const components = { ...OverlayComponents, ...props.components };
    const styles = useMemo(() => getOverlayStyles(), []);
    return components.onRender({
        className: getClassNames([styles.overlay, styles[props.position ?? 'topRight'], props.className]),
        children: props.children,
    });
};
