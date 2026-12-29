import { useMemo } from "react";
import { getClassNames } from "@core";
import { RegionContext } from "../context";
import { ResponsiveRowItems } from "../item";
import { ResponsiveRowEndComponents, IResponsiveRowEndComponents } from "./components";
import { getResponsiveRowEndStyles } from "./styles";

/** Props for `ResponsiveRow.End`. */
export interface IResponsiveRowEndProps {
    /** The parts drawn against the right. */
    children?: React.ReactNode;
    /** Added to the region, which draws no box of its own. */
    className?: string;
    /** Replacements for the region's slots. */
    components?: Partial<IResponsiveRowEndComponents>;
}

/** The row's right region; it draws no box of its own. */
export const ResponsiveRowEnd = (props: IResponsiveRowEndProps) => {
    const components = { ...ResponsiveRowEndComponents, ...props.components };
    const styles = useMemo(() => getResponsiveRowEndStyles(), []);
    return <RegionContext.Provider value="end">
        {components.onRender({ className: getClassNames([styles.responsiveRowEnd, props.className]), children: <ResponsiveRowItems>{props.children}</ResponsiveRowItems> })}
    </RegionContext.Provider>;
};
