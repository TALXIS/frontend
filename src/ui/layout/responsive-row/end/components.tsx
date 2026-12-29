/** The replaceable pieces of the row's end region. */
export interface IResponsiveRowEndComponents {
    /** The box of the end region. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
}

/** The defaults for {@link IResponsiveRowEndComponents}. */
export const ResponsiveRowEndComponents: IResponsiveRowEndComponents = {
    onRender: props => <div {...props} />,
};
