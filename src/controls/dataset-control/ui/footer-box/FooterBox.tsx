import { useMemo } from "react";
import { getClassNames } from "@core";
import { useTheme } from "@theme";
import { FooterBoxComponents, IFooterBoxComponents } from "./components";
import { getFooterBoxStyles } from "./styles";

/** Props for the footer's box, as plain UI. */
export interface IFooterBoxProps {
    /** What the footer holds, laid out by itself. */
    children?: React.ReactNode;
    /** Added to the box. */
    className?: string;
    /** Replacements for the box's slots. */
    components?: Partial<IFooterBoxComponents>;
}

/** The space below the records, with no layout of its own. */
export const FooterBox = (props: IFooterBoxProps) => {
    const { className, children } = props;
    const components = { ...FooterBoxComponents, ...props.components };
    const theme = useTheme();
    const styles = useMemo(() => getFooterBoxStyles(theme), [theme]);

    return components.onRender({ className: getClassNames([styles.datasetControlFooter, className]), children });
};
