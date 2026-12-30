/** What the box of a fit row is handed. */
export interface IFitRowRenderProps extends React.HTMLAttributes<HTMLDivElement>, React.RefAttributes<HTMLDivElement> { }

/** The replaceable pieces of a fit row. */
export interface IFitRowComponents {
    /** You MUST spread the props onto the row's box: they carry the `ref` the row measures. */
    onRender: (props: IFitRowRenderProps) => JSX.Element | null;
}

/** The defaults for {@link IFitRowComponents}. */
export const FitRowComponents: IFitRowComponents = {
    onRender: props => <div {...props} />,
};
