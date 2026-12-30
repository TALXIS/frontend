import { useMemo } from "react";
import { getClassNames } from "@core";
import { RegionContext } from "../../region/context";
import { FitRowItems } from "../item";
import { FitRowStartComponents, IFitRowStartComponents } from "./components";
import { getFitRowStartStyles } from "./styles";

/** Props for `FitRow.Start`. */
export interface IFitRowStartProps {
    /** The parts drawn against the left. */
    children?: React.ReactNode;
    /** Added to the region, which draws no box of its own. */
    className?: string;
    /** Replacements for the region's slots. */
    components?: Partial<IFitRowStartComponents>;
}

/** The row's left region; it draws no box of its own. */
export const FitRowStart = (props: IFitRowStartProps) => {
    const components = { ...FitRowStartComponents, ...props.components };
    const styles = useMemo(() => getFitRowStartStyles(), []);
    return <RegionContext.Provider value="start">
        {components.onRender({ className: getClassNames([styles.fitRowStart, props.className]), children: <FitRowItems>{props.children}</FitRowItems> })}
    </RegionContext.Provider>;
};
