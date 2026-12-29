/** The replaceable pieces of a legend. */
export interface ILegendComponents {
    /** The card around the rows. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
}

/** The defaults for {@link ILegendComponents}. */
export const LegendComponents: ILegendComponents = {
    onRender: props => <div {...props} />,
};
