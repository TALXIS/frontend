import { ReactNode, useMemo } from "react";
import { getClassNames } from "@core";
import { useTheme } from "@theme";
import { useOptionalResponsiveRow } from "../../../../layout";
import { ICardTitleComponents, CardTitleComponents } from "./components";
import { getCardTitleStyles } from "./styles";

export interface ICardTitleProps {
    /** A string is also its tooltip. */
    children?: ReactNode;
    /** Keeps the title on one line, cut off with an ellipsis; it wraps by default. */
    nowrap?: boolean;
    className?: string;
    /** Replacements for its slots. */
    components?: Partial<ICardTitleComponents>;
}

/** The card's title. */
export const CardTitle = (props: ICardTitleProps) => {
    const components = { ...CardTitleComponents, ...props.components };
    const theme = useTheme();
    const isInResponsiveRow = !!useOptionalResponsiveRow();
    const styles = useMemo(() => getCardTitleStyles(theme, !!props.nowrap, isInResponsiveRow), [theme, props.nowrap, isInResponsiveRow]);
    return components.onRender({
        className: getClassNames([styles.cardTitle, props.className]),
        title: typeof props.children === 'string' ? props.children : undefined,
        children: props.children,
    });
};
