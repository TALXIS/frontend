import type { ReactNode } from "react";
import { IPopupContentComponents, PopupContentComponents } from "./components";

export interface IPopupContentProps {
    children?: ReactNode;
    /** Replacements for its slots. */
    components?: Partial<IPopupContentComponents>;
}

/** Everything inside a popup. */
export const PopupContent = (props: IPopupContentProps) => {
    const components = { ...PopupContentComponents, ...props.components };
    return components.onRender({ children: props.children });
};
