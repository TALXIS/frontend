/** The replaceable pieces of the end region. */
export interface IRegionEndComponents {
    /** The box of the end region. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
}

/** The defaults for {@link IRegionEndComponents}. */
export const RegionEndComponents: IRegionEndComponents = {
    onRender: props => <div {...props} />,
};
