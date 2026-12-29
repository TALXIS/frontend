import type { ILegendSwatchComponents } from "./swatch";
import type { ILegendTextComponents } from "./text";

/** The replaceable pieces of a legend's row. */
export interface ILegendItemComponents {
    /** The row. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    /** The slots of the spot of colour. */
    swatch?: Partial<ILegendSwatchComponents>;
    /** The slots of the text. */
    text?: Partial<ILegendTextComponents>;
}

/** The defaults for {@link ILegendItemComponents}. */
export const LegendItemComponents: ILegendItemComponents = {
    onRender: props => <div {...props} />,
};
