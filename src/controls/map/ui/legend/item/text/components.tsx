/** The replaceable pieces of a legend's text. */
export interface ILegendTextComponents {
    /** The text itself. */
    onRender: (props: React.HTMLAttributes<HTMLSpanElement>) => JSX.Element | null;
}

/** The defaults for {@link ILegendTextComponents}. */
export const LegendTextComponents: ILegendTextComponents = {
    onRender: props => <span {...props} />,
};
