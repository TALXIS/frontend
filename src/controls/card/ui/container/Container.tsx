import { ReactNode, useMemo } from "react";
import { getClassNames } from "@core";
import { useTheme } from "@theme";
import { Flex } from "@ui";
import { ICardComponents, CardComponents } from "./components";
import { getCardStyles } from "./styles";

/** Props for the card's box, as plain UI. */
export interface ICardProps {
    /** What the card holds, one part under another. */
    children?: ReactNode;
    className?: string;
    /** Replacements for its slots. */
    components?: Partial<ICardComponents>;
}

/** The card's box, with the look of a form section. */
export const Container = (props: ICardProps) => {
    const components = { ...CardComponents, ...props.components };
    const theme = useTheme();
    const styles = useMemo(() => getCardStyles(theme), [theme]);
    return <Flex.Root direction="column" className={getClassNames([styles.card, props.className])} components={{ onRender: components.onRender }}>{props.children}</Flex.Root>;
};
