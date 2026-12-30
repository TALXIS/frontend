import * as React from "react";
import { Flex } from "@ui/layout";
import { ColumnContext } from "./context";
import { Layout } from "../../layout";
import { useTabContext } from "../tab";

export interface IColumnProps {
    id?: string;
    //this is because of form builder => TODO: solve more cleanly
    dataId?: string;
    colspan?: number;
    children?: React.ReactNode;
    style?: React.CSSProperties;
}

export const Column = (props: IColumnProps) => {
    const { children, colspan } = props;
    const { columnsPerRow = 1 } = { ...useTabContext() };
    const layoutStyle = Layout.getColumnStyles(colspan, columnsPerRow);

    return <Flex.Column gap={12} data-id={props.dataId ?? (props.id ? `column-${props.id}` : undefined)} style={{ ...layoutStyle, ...props.style }}>
        <ColumnContext.Provider value={props}>
            {children}
        </ColumnContext.Provider>
    </Flex.Column>;
};
