import { mergeStyleSets } from "@fluentui/react";
import { ITheme } from "@theme";
import { getFlexStyles } from "../../layout";

export const getPanelStyles = (theme: ITheme) => {
    return mergeStyleSets({
        footer: {
            borderTop: `1px solid ${theme.semanticColors.bodyDivider}`
        },
        footerInner: {
            padding: '12px 15px'
        },
        scrollableContent: {
            ...getFlexStyles({ direction: 'column', fill: true }),
            overflowX: 'hidden'
        },
        content: {
            ...getFlexStyles({ direction: 'column', fill: true, padding: 0 })
        },
        commands: {
            paddingTop: 16,
            paddingBottom: 16,
            borderBottom: `1px solid ${theme.semanticColors.bodyDivider}`
        },
        header: {
            paddingLeft: 15,
            paddingRight: 15
        },
        closeButton: {
            //lines the glyph up with the body's 15px edge
            marginRight: 9
        },
        headerText: {
            whiteSpace: 'normal'
        },
        body: {
            scrollbarWidth: 'thin'
        }
    });
}
