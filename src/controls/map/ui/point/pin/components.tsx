import type { IPointDotComponents } from "./dot";

/** The replaceable pieces of the pin. */
export interface IPinComponents {
    /** The pin itself; `Map.Ui.Point.Icon` and `Image` fit here. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    /** The slots of the dot in its centre. */
    dot?: Partial<IPointDotComponents>;
}

/** The defaults for {@link IPinComponents}. */
export const PinComponents: IPinComponents = {
    onRender: props => <div {...props} />,
};
