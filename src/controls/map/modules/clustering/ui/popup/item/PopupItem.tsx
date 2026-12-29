import { css } from "@fluentui/react";
import { ReactNode, useMemo } from "react";
import { useTheme } from "@theme";
import { IPopupItemComponents, PopupItemComponents } from "./components";
import { getPopupItemStyles } from "./styles";

export interface IPopupItemProps {
    /** The record's card. */
    children?: ReactNode;
    className?: string;
    /** Replacements for its slots. */
    components?: Partial<IPopupItemComponents>;
}

/** One record in a cluster's popup, with a line above all but the first. */
export const PopupItem = (props: IPopupItemProps) => {
    const components = { ...PopupItemComponents, ...props.components };
    const theme = useTheme();
    const styles = useMemo(() => getPopupItemStyles(theme), [theme]);
    return components.onRender({ className: css(styles.item, props.className), children: props.children });
};
