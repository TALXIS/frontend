/** The replaceable pieces of the user's dot. */
export interface IDotComponents {
    /** The dot, centred on where the user is. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
}

/** The defaults for {@link IDotComponents}. */
export const DotComponents: IDotComponents = {
    onRender: props => <div {...props} />,
};
