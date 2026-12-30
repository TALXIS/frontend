import { useMemo } from "react";
import { getClassNames } from "@core";
import { HeaderBoxComponents, IHeaderBoxComponents } from "./components";
import { getHeaderBoxStyles } from "./styles";

/** Props for the header's box, as plain UI. */
export interface IHeaderBoxProps {
    /** What the header holds, laid out by itself. */
    children?: React.ReactNode;
    /** Added to the box. */
    className?: string;
    /** Insets the content from the edges, for a control that fills its parent. */
    isPadded?: boolean;
    /** Replacements for the box's slots. */
    components?: Partial<IHeaderBoxComponents>;
}

/** The space above the records, with no layout of its own. */
export const HeaderBox = (props: IHeaderBoxProps) => {
    const { isPadded, className, children } = props;
    const components = { ...HeaderBoxComponents, ...props.components };
    const styles = useMemo(() => getHeaderBoxStyles(!!isPadded), [isPadded]);

    return components.onRender({ className: getClassNames([styles.datasetControlHeader, className]), children });
};
