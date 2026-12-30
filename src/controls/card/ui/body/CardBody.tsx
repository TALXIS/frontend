import { ReactNode } from "react";
import { Flex } from "@ui";
import { useOptionalCardContext } from "../context";
import { ICardBodyComponents, CardBodyComponents } from "./components";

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
    return <Flex.Fill padding={16} overflow='auto' onScroll={event => card?.onBodyScrolledChanged(event.currentTarget.scrollTop > 0)} className={props.className} components={{ onRender: components.onRender }}>{props.children}</Flex.Fill>;
};
