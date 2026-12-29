/** What the swatch is handed. */
export interface ILegendSwatchRenderProps {
    className: string;
    color: string;
}

/** The replaceable pieces of a legend's swatch. */
export interface ILegendSwatchComponents {
    /** The swatch itself; an icon or an image fits here. */
    onRender: (props: ILegendSwatchRenderProps) => JSX.Element | null;
}

/** The defaults for {@link ILegendSwatchComponents}. */
export const LegendSwatchComponents: ILegendSwatchComponents = {
    onRender: ({ className, color }) => <span className={className} style={{ background: color }} />,
};
