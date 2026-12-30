import { ReactNode, useMemo } from "react";
import { getClassNames } from "@core";
import { useTheme } from "@theme";
import { ICardFooterComponents, CardFooterComponents } from "./components";
import { getCardFooterStyles } from "./styles";

/** Props for the card's footer, as plain UI. */
export interface ICardFooterProps {
    /** What the footer holds, laid out by itself. */
    children?: ReactNode;
    className?: string;
    /** Replacements for its slots. */
    components?: Partial<ICardFooterComponents>;
}

/** The space at the bottom of the card, below a divider, with no layout of its own. */
export const CardFooter = (props: ICardFooterProps) => {
    const components = { ...CardFooterComponents, ...props.components };
    const theme = useTheme();
    const styles = useMemo(() => getCardFooterStyles(theme), [theme]);
    return components.onRender({ className: getClassNames([styles.cardFooter, props.className]), children: props.children });
};
