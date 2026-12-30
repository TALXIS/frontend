import { ReactNode, useMemo, useState } from "react";
import { getClassNames } from "@core";
import { useTheme } from "@theme";
import { Flex } from "@ui";
import { CardContext } from "../context";
import { ICardComponents, CardComponents } from "./components";
import { getCardStyles } from "./styles";

/** Props for the card's box, as plain UI. */
export interface ICardProps {
    /** What the card holds, one part under another. */
    children?: ReactNode;
    /** Such as `300px` or `50%`; left out, a row makes it as wide as its content. */
    width?: string;
    /** Such as `400px` or `100%`, in which the body scrolls; left out, it grows with its children. */
    height?: string;
    className?: string;
    /** Replacements for its slots. */
    components?: Partial<ICardComponents>;
}

/** The card's box, with the look of a form section. */
export const Container = (props: ICardProps) => {
    const components = { ...CardComponents, ...props.components };
    const theme = useTheme();
    const styles = useMemo(() => getCardStyles(theme), [theme]);
    const [isBodyScrolled, setIsBodyScrolled] = useState(false);
    const context = useMemo(() => ({ isBodyScrolled, onBodyScrolledChanged: setIsBodyScrolled }), [isBodyScrolled]);
    return <CardContext.Provider value={context}>
        <Flex.Root width={props.width} height={props.height ?? 'auto'} className={getClassNames([styles.card, props.className])} components={{ onRender: components.onRender }}>{props.children}</Flex.Root>
    </CardContext.Provider>;
};
