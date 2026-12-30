import { ReactNode } from "react";
import { Flex } from "@ui";
import { ICardBodyComponents, CardBodyComponents } from "./components";

export interface ICardBodyProps {
    children?: ReactNode;
    className?: string;
    /** Replacements for its slots. */
    components?: Partial<ICardBodyComponents>;
}

/** The card's content. */
export const CardBody = (props: ICardBodyProps) => {
    const components = { ...CardBodyComponents, ...props.components };
    //never lower than its content, which would run over the footer
    return <Flex.Fill padding={16} minHeight='auto' className={props.className} components={{ onRender: components.onRender }}>{props.children}</Flex.Fill>;
};
