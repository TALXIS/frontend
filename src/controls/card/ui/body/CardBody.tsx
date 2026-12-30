import { ReactNode, useMemo } from "react";
import { getClassNames } from "@core";
import { Flex } from "@ui";
import { useOptionalCardContext } from "../context";
import { ICardBodyComponents, CardBodyComponents } from "./components";
import { getCardBodyStyles } from "./styles";

export interface ICardBodyProps {
    children?: ReactNode;
    className?: string;
    /** Replacements for its slots. */
    components?: Partial<ICardBodyComponents>;
}

/** The card's content, which scrolls when the card is lower. */
export const CardBody = (props: ICardBodyProps) => {
    const components = { ...CardBodyComponents, ...props.components };
    const card = useOptionalCardContext();
    const styles = useMemo(() => getCardBodyStyles(), []);
    return <Flex.Fill padding={16} overflow='auto' onScroll={event => card?.onBodyScrolledChanged(event.currentTarget.scrollTop > 0)} className={getClassNames([styles.cardBody, props.className])} components={{ onRender: components.onRender }}>{props.children}</Flex.Fill>;
};
