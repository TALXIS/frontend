/** The replaceable pieces of a fit row's group. */
export interface IFitRowGroupComponents {
    /** The box of the group. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
}

/** The defaults for {@link IFitRowGroupComponents}. */
export const FitRowGroupComponents: IFitRowGroupComponents = {
    onRender: props => <div {...props} />,
};
