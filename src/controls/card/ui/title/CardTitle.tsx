import { ReactNode, useMemo } from "react";
import { getClassNames } from "@core";
import { useTheme } from "@theme";
import { Flex } from "@ui";
import { ICardTitleComponents, CardTitleComponents } from "./components";
import { getCardTitleStyles } from "./styles";

const MIN_WIDTH = 80;

export interface ICardTitleProps {
    /** A string is also its tooltip. */
    children?: ReactNode;
    /** Keeps the title on one line, cut off with an ellipsis; it wraps by default. */
    nowrap?: boolean;
    className?: string;
    /** Replacements for its slots. */
    components?: Partial<ICardTitleComponents>;
}

/** The card's title, which gives way before the other parts of its row do. */
export const CardTitle = (props: ICardTitleProps) => {
    const components = { ...CardTitleComponents, ...props.components };
    const theme = useTheme();
    const styles = useMemo(() => getCardTitleStyles(theme, !!props.nowrap), [theme, props.nowrap]);
    return <Flex.Shrink minWidth={MIN_WIDTH}>
        {components.onRender({
            className: getClassNames([styles.cardTitle, props.className]),
            title: typeof props.children === 'string' ? props.children : undefined,
            children: props.children,
        })}
    </Flex.Shrink>;
};
