/** The replaceable pieces of the row's start region. */
export interface IResponsiveRowStartComponents {
    /** The box of the start region. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
}

/** The defaults for {@link IResponsiveRowStartComponents}. */
export const ResponsiveRowStartComponents: IResponsiveRowStartComponents = {
    onRender: props => <div {...props} />,
};
