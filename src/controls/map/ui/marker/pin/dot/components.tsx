/** The replaceable pieces of a pin's dot. */
export interface IMarkerDotComponents {
    /** The dot itself. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
}

/** The defaults for {@link IMarkerDotComponents}. */
export const MarkerDotComponents: IMarkerDotComponents = {
    onRender: props => <div {...props} />,
};
