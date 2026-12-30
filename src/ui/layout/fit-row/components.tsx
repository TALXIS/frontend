/** What the box of a fit row is handed; without its `ref` the row never turns compact. */
export interface IFitRowRenderProps extends React.HTMLAttributes<HTMLDivElement>, React.RefAttributes<HTMLDivElement> { }

/** The replaceable pieces of a fit row. */
export interface IFitRowComponents {
    /** The box of the row. */
    onRender: (props: IFitRowRenderProps) => JSX.Element | null;
}

/** The defaults for {@link IFitRowComponents}. */
export const FitRowComponents: IFitRowComponents = {
    onRender: props => <div {...props} />,
};
