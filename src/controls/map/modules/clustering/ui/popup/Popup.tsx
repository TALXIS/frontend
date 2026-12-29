import { css } from "@fluentui/react";
import { ReactNode, useMemo } from "react";
import type { IUiCalloutRenderProps } from "@ui";
import { PopupCallout } from "./callout";
import { IPopupComponents, PopupComponents } from "./components";
import { PopupItem } from "./item";
import { getPopupStyles } from "./styles";

export interface IPopupProps {
    /** What the popup points at. */
    anchor: IUiCalloutRenderProps['anchor'];
    onDismiss?: () => void;
    /** The records' cards, each in an `Item`. */
    children?: ReactNode;
    className?: string;
    /** Replacements for its slots. */
    components?: Partial<IPopupComponents>;
}

const PopupRoot = (props: IPopupProps) => {
    const components = { ...PopupComponents, ...props.components };
    const styles = useMemo(() => getPopupStyles(), []);
    return components.onRender({
        anchor: props.anchor,
        onDismiss: props.onDismiss,
        className: css(styles.popup, props.className),
        children: props.children,
    });
};

/** Lists the records of a cluster, one card under another. */
export const Popup = Object.assign(PopupRoot, {
    /** The callout pointed at the badge. */
    Callout: PopupCallout,
    /** One record's card. */
    Item: PopupItem,
});
