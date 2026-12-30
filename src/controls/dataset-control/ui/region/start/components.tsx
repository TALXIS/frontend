/** The replaceable pieces of the start region. */
export interface IRegionStartComponents {
    /** The box of the start region. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
}

/** The defaults for {@link IRegionStartComponents}. */
export const RegionStartComponents: IRegionStartComponents = {
    onRender: props => <div {...props} />,
};
