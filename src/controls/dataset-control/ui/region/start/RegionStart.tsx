import { useMemo } from "react";
import { getClassNames } from "@core";
import { RegionContext } from "@ui/layout/region/context";
import { RegionItems } from "../items";
import { RegionStartComponents, IRegionStartComponents } from "./components";
import { getRegionStartStyles } from "./styles";

/** Props for `Header.Start` and `Footer.Start`. */
export interface IRegionStartProps {
    /** The parts drawn against the left. */
    children?: React.ReactNode;
    /** Added to the region, which draws no box of its own. */
    className?: string;
    /** Replacements for the region's slots. */
    components?: Partial<IRegionStartComponents>;
}

/** The left region; it draws no box of its own. */
export const RegionStart = (props: IRegionStartProps) => {
    const components = { ...RegionStartComponents, ...props.components };
    const styles = useMemo(() => getRegionStartStyles(), []);
    return <RegionContext.Provider value="start">
        {components.onRender({ className: getClassNames([styles.regionStart, props.className]), children: <RegionItems>{props.children}</RegionItems> })}
    </RegionContext.Provider>;
};
