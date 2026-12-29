import { useMemo } from "react";
import { getClassNames } from "@core";
import { ILegendItemComponents, LegendItemComponents } from "./components";
import { getLegendItemStyles } from "./styles";
import { LegendSwatch } from "./swatch";
import { LegendText } from "./text";

export interface ILegendItemProps {
    text: string;
    /** The theme's primary by default, like a pin's. */
    color?: string;
    className?: string;
    /** Replacements for its slots. */
    components?: Partial<ILegendItemComponents>;
}

/** One row of the legend: a colour and what it means. */
export const LegendItem = (props: ILegendItemProps) => {
    const components = { ...LegendItemComponents, ...props.components };
    const styles = useMemo(() => getLegendItemStyles(), []);
    return components.onRender({
        className: getClassNames([styles.item, props.className]),
        children: <>
            <LegendSwatch color={props.color} components={components.swatch} />
            <LegendText text={props.text} components={components.text} />
        </>,
    });
};
