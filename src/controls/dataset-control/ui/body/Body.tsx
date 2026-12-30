import { Flex } from "@ui/layout";
import { BodyComponents, IBodyComponents } from "./components";

/** Props for the body, as plain UI. */
export interface IBodyProps {
    /** What shows the records. */
    children?: React.ReactNode;
    /** Added to its box. */
    className?: string;
    /** Replacements for its slots. */
    components?: Partial<IBodyComponents>;
}

/** What fills the height the header and footer leave, usually the grid. */
export const Body = (props: IBodyProps) => {
    const components = { ...BodyComponents, ...props.components };
    return <Flex.Column fill className={props.className} components={{ onRender: components.onRender }}>{props.children}</Flex.Column>;
};
