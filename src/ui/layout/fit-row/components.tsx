/** The replaceable pieces of a fit row. */
export interface IFitRowComponents {
    /** The box of the row. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
}

/** The defaults for {@link IFitRowComponents}. */
export const FitRowComponents: IFitRowComponents = {
    onRender: props => <div {...props} />,
};
