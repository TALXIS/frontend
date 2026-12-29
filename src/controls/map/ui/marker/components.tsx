import type { IPinComponents } from "./pin";

/** The replaceable pieces of a marker. */
export interface IMarkerComponents {
    /** The box anchored at its bottom centre; `Map.Ui.Marker` with `colors` fits here. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    /** The slots of the pin in the box. */
    pin?: Partial<IPinComponents>;
}

/** The defaults for {@link IMarkerComponents}. */
export const MarkerComponents: IMarkerComponents = {
    onRender: props => <div {...props} />,
};
