import { ReactNode, useMemo } from "react";
import { getClassNames } from "@core";
import { useTheme } from "@theme";
import { Flex } from "@ui/layout";
import { ILegendComponents, LegendComponents } from "./components";
import { LegendItem } from "./item";
import { getLegendStyles } from "./styles";

export interface ILegendProps {
    className?: string;
    /** The rows, one under another. */
    children?: ReactNode;
    /** Replacements for its slots. */
    components?: Partial<ILegendComponents>;
}

const LegendRoot = (props: ILegendProps) => {
    const components = { ...LegendComponents, ...props.components };
    const theme = useTheme();
    const styles = useMemo(() => getLegendStyles(theme), [theme]);
    return <Flex.Column gap={4} padding='8px 12px' minHeight={0} overflow='auto' className={getClassNames([styles.legend, props.className])} components={{ onRender: components.onRender }}>
        {props.children}
    </Flex.Column>;
};

/** A card of rows that say what the pins' colours mean. */
export const Legend = Object.assign(LegendRoot, {
    /** One colour and what it means. */
    Item: LegendItem,
});
