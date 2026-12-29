import { useMemo } from "react";
import { useTheme } from "@theme";
import { ILegendTextComponents, LegendTextComponents } from "./components";
import { getLegendTextStyles } from "./styles";

export interface ILegendTextProps {
    text: string;
    /** Replacements for its slots. */
    components?: Partial<ILegendTextComponents>;
}

/** What a colour of the legend means. */
export const LegendText = (props: ILegendTextProps) => {
    const components = { ...LegendTextComponents, ...props.components };
    const theme = useTheme();
    const styles = useMemo(() => getLegendTextStyles(theme), [theme]);
    return components.onRender({ className: styles.text, children: props.text });
};
