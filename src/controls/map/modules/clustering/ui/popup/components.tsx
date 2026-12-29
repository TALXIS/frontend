import type { IUiCalloutRenderProps } from "@ui";
import { PopupCallout } from "./callout";
import type { IPopupItemComponents } from "./item";

/** The replaceable pieces of a cluster's popup. */
export interface IPopupComponents {
    /** What the cards are drawn in; defaults to `Map.Clustering.Ui.Popup.Callout`. */
    onRender: (props: IUiCalloutRenderProps) => JSX.Element | null;
    /** The box around each card. */
    item?: Partial<IPopupItemComponents>;
}

/** The defaults for {@link IPopupComponents}. */
export const PopupComponents: IPopupComponents = {
    onRender: props => <PopupCallout {...props} />,
};
