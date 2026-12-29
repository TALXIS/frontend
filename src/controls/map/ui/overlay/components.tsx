/** The replaceable pieces of an overlay. */
export interface IOverlayComponents {
    /** The box in the corner. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
}

/** The defaults for {@link IOverlayComponents}. */
export const OverlayComponents: IOverlayComponents = {
    onRender: props => <div {...props} />,
};
