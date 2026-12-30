import { mergeStyleSets } from "@fluentui/react";
import { getFlexStyles } from "@ui/layout";

export const getCalloutStyles = () => mergeStyleSets({
    root: {
        minHeight: 200,
        padding: 16,
        '.ms-Callout-main': {
            ...getFlexStyles({ direction: 'column', gap: 10, minHeight: 180 }),
        },
        //the value controls bring an inset the callout already has
        '.TALXIS__combobox__root, [class*="TALXIS__textfield__root"], [class*="TALXIS__tag-picker__root"]': {
            padding: '0px !important',
        },
    },
});
