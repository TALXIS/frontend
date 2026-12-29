import type { IMarkerDotComponents } from "./dot";

/** The replaceable pieces of the pin. */
export interface IPinComponents {
    /** The pin itself; `Map.Ui.Marker.Icon` and `Image` fit here. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    /** The slots of the dot in its centre. */
    dot?: Partial<IMarkerDotComponents>;
}

/** The defaults for {@link IPinComponents}. */
export const PinComponents: IPinComponents = {
    onRender: props => <div {...props} />,
};
