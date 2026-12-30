import { useMemo } from "react";
import { getClassNames } from "@core";
import { RegionContext } from "@ui/layout/region/context";
import { RegionItems } from "../items";
import { RegionEndComponents, IRegionEndComponents } from "./components";
import { getRegionEndStyles } from "./styles";

/** Props for `Header.End` and `Footer.End`. */
export interface IRegionEndProps {
    /** The parts drawn against the right. */
    children?: React.ReactNode;
    /** Added to the region, which draws no box of its own. */
    className?: string;
    /** Replacements for the region's slots. */
    components?: Partial<IRegionEndComponents>;
}

/** The right region; it draws no box of its own. */
export const RegionEnd = (props: IRegionEndProps) => {
    const components = { ...RegionEndComponents, ...props.components };
    const styles = useMemo(() => getRegionEndStyles(), []);
    return <RegionContext.Provider value="end">
        {components.onRender({ className: getClassNames([styles.regionEnd, props.className]), children: <RegionItems>{props.children}</RegionItems> })}
    </RegionContext.Provider>;
};
