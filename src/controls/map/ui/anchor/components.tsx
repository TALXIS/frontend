/** The replaceable pieces of an anchor. */
export interface IAnchorComponents {
    /** The box of no size that its children are centred on. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
}

/** The defaults for {@link IAnchorComponents}. */
export const AnchorComponents: IAnchorComponents = {
    onRender: props => <div {...props} />,
};
