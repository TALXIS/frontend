/** The replaceable pieces of the user's dot. */
export interface ILocationDotComponents {
    /** The dot, centred on where the user is. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
}

/** The defaults for {@link ILocationDotComponents}. */
export const LocationDotComponents: ILocationDotComponents = {
    onRender: props => <div {...props} />,
};
