/** The replaceable pieces of the row's end region. */
export interface IFitRowEndComponents {
    /** The box of the end region. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
}

/** The defaults for {@link IFitRowEndComponents}. */
export const FitRowEndComponents: IFitRowEndComponents = {
    onRender: props => <div {...props} />,
};
