/** The replaceable pieces of a pin's dot. */
export interface IPointDotComponents {
    /** The dot itself. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
}

/** The defaults for {@link IPointDotComponents}. */
export const PointDotComponents: IPointDotComponents = {
    onRender: props => <div {...props} />,
};
