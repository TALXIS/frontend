import * as React from "react";
import { Flex } from "@ui/layout";
import { ColumnComponents, IColumnComponents } from "./components";
import { Layout } from "../../layout";
import { useFormV2UiTabContext } from "../tab";

export interface IColumnProps {
    /** How many of the tab's columns it spans. */
    colspan?: number;
    children?: React.ReactNode;
    /** Replacements for its slots. */
    components?: Partial<IColumnComponents>;
}

/** A column of sections inside a tab. */
export const Column = (props: IColumnProps) => {
    const components = { ...ColumnComponents, ...props.components };
    const { columnsPerRow = 1 } = { ...useFormV2UiTabContext() };

    return <Flex.Column gap={12} style={Layout.getColumnStyles(props.colspan, columnsPerRow)} components={{ onRender: components.onRender }}>
        {props.children}
    </Flex.Column>;
};
