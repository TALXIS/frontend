import type { ReactNode } from "react";

/** What a popup's whole content is handed. */
export interface IPopupContentRenderProps {
    /** The default content. */
    children?: ReactNode;
}

/** The replaceable pieces of a popup's content. */
export interface IPopupContentComponents {
    /** The whole content, composed from `Map.Popup`'s parts or around the default. */
    onRender: (props: IPopupContentRenderProps) => JSX.Element | null;
}

/** The defaults for {@link IPopupContentComponents}. */
export const PopupContentComponents: IPopupContentComponents = {
    onRender: props => <>{props.children}</>,
};
