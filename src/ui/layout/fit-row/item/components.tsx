/** What the box of a fit row's item is handed. */
export interface IFitRowItemRenderProps extends React.HTMLAttributes<HTMLDivElement>, React.RefAttributes<HTMLDivElement> { }

/** The replaceable pieces of a fit row's item. */
export interface IFitRowItemComponents {
    /** You MUST spread the props onto the item's box: they carry the `ref` that finds the part. */
    onRender: (props: IFitRowItemRenderProps) => JSX.Element | null;
}

/** The defaults for {@link IFitRowItemComponents}. */
export const FitRowItemComponents: IFitRowItemComponents = {
    onRender: props => <div {...props} />,
};
