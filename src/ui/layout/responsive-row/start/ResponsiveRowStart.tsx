import { useMemo } from "react";
import { getClassNames } from "@core";
import { RegionContext } from "../context";
import { ResponsiveRowItems } from "../item";
import { ResponsiveRowStartComponents, IResponsiveRowStartComponents } from "./components";
import { getResponsiveRowStartStyles } from "./styles";

/** Props for `ResponsiveRow.Start`. */
export interface IResponsiveRowStartProps {
    /** The parts drawn against the left. */
    children?: React.ReactNode;
    /** Added to the region, which draws no box of its own. */
    className?: string;
    /** Replacements for the region's slots. */
    components?: Partial<IResponsiveRowStartComponents>;
}

/** The row's left region; it draws no box of its own. */
export const ResponsiveRowStart = (props: IResponsiveRowStartProps) => {
    const components = { ...ResponsiveRowStartComponents, ...props.components };
    const styles = useMemo(() => getResponsiveRowStartStyles(), []);
    return <RegionContext.Provider value="start">
        {components.onRender({ className: getClassNames([styles.responsiveRowStart, props.className]), children: <ResponsiveRowItems>{props.children}</ResponsiveRowItems> })}
    </RegionContext.Provider>;
};
