/** The replaceable pieces of the footer's box. */
export interface IFooterBoxComponents {
    /** The box of the footer. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
}

/** The defaults for {@link IFooterBoxComponents}. */
export const FooterBoxComponents: IFooterBoxComponents = {
    onRender: props => <div {...props} />,
};
