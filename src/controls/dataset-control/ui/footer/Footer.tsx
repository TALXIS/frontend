import { useMemo } from "react";
import { getClassNames } from "@core";
import { useTheme } from "@theme";
import { FooterComponents, IFooterComponents } from "./components";
import { getFooterStyles } from "./styles";

/** Props for the footer, as plain UI. */
export interface IFooterProps {
    /** What the footer holds, laid out by itself. */
    children?: React.ReactNode;
    /** Added to the footer's box. */
    className?: string;
    /** Replacements for the footer's slots. */
    components?: Partial<IFooterComponents>;
}

/** The space below the records, with no layout of its own. */
export const Footer = (props: IFooterProps) => {
    const { className, children } = props;
    const components = { ...FooterComponents, ...props.components };
    const theme = useTheme();
    const styles = useMemo(() => getFooterStyles(theme), [theme]);

    return components.onRender({ className: getClassNames([styles.datasetControlFooter, className]), children });
};
