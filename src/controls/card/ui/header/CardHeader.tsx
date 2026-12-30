import { ReactNode, useMemo } from "react";
import { getClassNames } from "@core";
import { useTheme } from "@theme";
import { useOptionalCardContext } from "../context";
import { ICardHeaderComponents, CardHeaderComponents } from "./components";
import { getCardHeaderStyles } from "./styles";

/** Props for the card's header, as plain UI. */
export interface ICardHeaderProps {
    /** What the header holds, laid out by itself. */
    children?: ReactNode;
    className?: string;
    /** Replacements for its slots. */
    components?: Partial<ICardHeaderComponents>;
}

/** The space at the top of the card, with no layout of its own. */
export const CardHeader = (props: ICardHeaderProps) => {
    const components = { ...CardHeaderComponents, ...props.components };
    const theme = useTheme();
    const isBodyScrolled = !!useOptionalCardContext()?.isBodyScrolled;
    const styles = useMemo(() => getCardHeaderStyles(theme, isBodyScrolled), [theme, isBodyScrolled]);
    return components.onRender({ className: getClassNames([styles.cardHeader, props.className]), children: props.children });
};
