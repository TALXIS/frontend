/** The replaceable pieces of the row's start region. */
export interface IFitRowStartComponents {
    /** The box of the start region. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
}

/** The defaults for {@link IFitRowStartComponents}. */
export const FitRowStartComponents: IFitRowStartComponents = {
    onRender: props => <div {...props} />,
};
