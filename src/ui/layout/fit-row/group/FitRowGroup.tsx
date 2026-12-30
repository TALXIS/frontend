import { useMemo } from "react";
import { getClassNames } from "@core";
import type { IRegion } from "../../region";
import { RegionContext } from "../../region/context";
import { assertChildren } from "../assertChildren";
import { FitRowItem } from "../item";
import { FitRowGroupComponents, IFitRowGroupComponents } from "./components";
import { getFitRowGroupStyles } from "./styles";

/** Props for `FitRow.Group`. */
export interface IFitRowGroupProps {
    /** The side the items are drawn against, which they read with `useOptionalRegion()`. */
    region: IRegion;
    /** Only `FitRow.Item`s; anything else throws. */
    children?: React.ReactNode;
    /** Added to the group, which draws no box of its own. */
    className?: string;
    /** Replacements for the group's slots. */
    components?: Partial<IFitRowGroupComponents>;
}

/** The items on one side of a `FitRow`; it draws no box of its own. */
export const FitRowGroup = (props: IFitRowGroupProps) => {
    assertChildren('FitRow.Group', props.children, { 'FitRow.Item': FitRowItem });
    const { region } = props;
    const components = { ...FitRowGroupComponents, ...props.components };
    const styles = useMemo(() => getFitRowGroupStyles(region), [region]);
    return <RegionContext.Provider value={region}>
        {components.onRender({ className: getClassNames([styles.fitRowGroup, props.className]), children: props.children })}
    </RegionContext.Provider>;
};
