/** The replaceable pieces of the header's box. */
export interface IHeaderBoxComponents {
    /** The box of the header. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
}

/** The defaults for {@link IHeaderBoxComponents}. */
export const HeaderBoxComponents: IHeaderBoxComponents = {
    onRender: props => <div {...props} />,
};
