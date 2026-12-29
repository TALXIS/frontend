import type { IPinComponents } from "./pin";

/** The replaceable pieces of a point. */
export interface IPointComponents {
    /** The box anchored at its bottom centre; `Map.Ui.Point` with `colors` fits here. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    /** The slots of the pin in the box. */
    pin?: Partial<IPinComponents>;
}

/** The defaults for {@link IPointComponents}. */
export const PointComponents: IPointComponents = {
    onRender: props => <div {...props} />,
};
