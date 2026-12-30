/** The replaceable pieces of the header. */
export interface IHeaderComponents {
    /** The box of the header. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
}

/** The defaults for {@link IHeaderComponents}. */
export const HeaderComponents: IHeaderComponents = {
    onRender: props => <div {...props} />,
};
