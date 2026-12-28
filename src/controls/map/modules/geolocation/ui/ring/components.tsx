/** What the accuracy ring is handed. */
export interface IRingRenderProps {
    className: string;
    /** In pixels, at the map's current zoom. */
    diameter: number;
}

/** The replaceable pieces of the accuracy ring. */
export interface IRingComponents {
    /** The ring, centred on where the user is. */
    onRender: (props: IRingRenderProps) => JSX.Element | null;
}

/** The defaults for {@link IRingComponents}. */
export const RingComponents: IRingComponents = {
    onRender: ({ className, diameter }) => <div className={className} style={{ width: diameter, height: diameter }} />,
};
