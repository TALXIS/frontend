/** The replaceable pieces of a responsive row. */
export interface IResponsiveRowComponents {
    /** The box of the row. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
}

/** The defaults for {@link IResponsiveRowComponents}. */
export const ResponsiveRowComponents: IResponsiveRowComponents = {
    onRender: props => <div {...props} />,
};
