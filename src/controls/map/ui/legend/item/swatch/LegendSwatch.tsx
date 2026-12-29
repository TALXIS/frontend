import { useMemo } from "react";
import { useTheme } from "@theme";
import { ILegendSwatchComponents, LegendSwatchComponents } from "./components";
import { getLegendSwatchStyles } from "./styles";

export interface ILegendSwatchProps {
    /** The theme's primary by default. */
    color?: string;
    /** Replacements for its slots. */
    components?: Partial<ILegendSwatchComponents>;
}

/** The spot of colour a row of the legend explains. */
export const LegendSwatch = (props: ILegendSwatchProps) => {
    const components = { ...LegendSwatchComponents, ...props.components };
    const { palette } = useTheme();
    const styles = useMemo(() => getLegendSwatchStyles(), []);
    return components.onRender({ className: styles.swatch, color: props.color ?? palette.themePrimary });
};
