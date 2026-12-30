import { useMemo } from "react";
import { getClassNames } from "@core";
import { RegionContext } from "../../region/context";
import { FitRowItems } from "../item";
import { FitRowEndComponents, IFitRowEndComponents } from "./components";
import { getFitRowEndStyles } from "./styles";

/** Props for `FitRow.End`. */
export interface IFitRowEndProps {
    /** The parts drawn against the right. */
    children?: React.ReactNode;
    /** Added to the region, which draws no box of its own. */
    className?: string;
    /** Replacements for the region's slots. */
    components?: Partial<IFitRowEndComponents>;
}

/** The row's right region; it draws no box of its own. */
export const FitRowEnd = (props: IFitRowEndProps) => {
    const components = { ...FitRowEndComponents, ...props.components };
    const styles = useMemo(() => getFitRowEndStyles(), []);
    return <RegionContext.Provider value="end">
        {components.onRender({ className: getClassNames([styles.fitRowEnd, props.className]), children: <FitRowItems>{props.children}</FitRowItems> })}
    </RegionContext.Provider>;
};
