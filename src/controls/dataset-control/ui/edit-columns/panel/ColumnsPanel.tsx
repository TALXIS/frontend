import { useRef } from "react";
import { Flex, IFlexRenderProps } from "@ui/layout";
import type { IUiCommand } from "@ui";
import { ColumnsPanelComponents, IColumnsPanelComponents } from "./components";
import { PanelFooter } from "./footer";
import { PanelDrawer } from "./drawer";
import { PanelCommands } from "./commands";

/** Props for the panel the column editor sits in, as plain UI. */
export interface IColumnsPanelProps {
    /** The panel's header. */
    title: string;
    /** The save button's text. */
    saveText: string;
    /** The cancel button's text. */
    cancelText: string;
    /** Disables the save button. */
    isSaveDisabled?: boolean;
    /** Called by the save button. */
    onSave: () => void;
    /** Called by the cancel button and on closing the panel. */
    onDismiss: () => void;
    /** Drawn above the selectors. */
    commands?: IUiCommand[];
    /** The selectors and the column list. */
    children?: React.ReactNode;
    /** Replacements for its slots. */
    components?: Partial<IColumnsPanelComponents>;
}

const ColumnsPanelRoot = (props: IColumnsPanelProps) => {
    const components = { ...ColumnsPanelComponents, ...props.components };
    const contentRef = useRef<HTMLDivElement>(null);
    const onRenderContent = ({ className, children }: IFlexRenderProps) => components.onRenderContent({ className: className!, contentRef, children });

    return components.onRender({
        title: props.title,
        contentRef,
        onDismiss: props.onDismiss,
        footer: <PanelFooter
            saveText={props.saveText}
            cancelText={props.cancelText}
            isSaveDisabled={props.isSaveDisabled}
            onSave={props.onSave}
            onCancel={props.onDismiss}
            components={components.footer} />,
        children: <Flex.Column gap={12} components={{ onRender: onRenderContent }}>
            {components.onRenderCommands({ className: '', commands: props.commands ?? [] })}
            {props.children}
        </Flex.Column>,
    });
};

/** The column editor's panel, with Save and Cancel under what it holds. */
export const ColumnsPanel = Object.assign(ColumnsPanelRoot, {
    /** The Fluent panel. */
    Drawer: PanelDrawer,
    /** The commands above the selectors. */
    Commands: PanelCommands,
    /** The save and cancel buttons. */
    Footer: PanelFooter,
});
