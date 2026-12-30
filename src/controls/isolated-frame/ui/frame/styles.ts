import { mergeStyleSets } from "@fluentui/react";

export const getFrameStyles = (height?: string, isPercentage?: boolean) => mergeStyleSets({
    frame: {
        display: 'block',
        width: '100%',
        height,
        border: 0,
        //a percentage height resolves to nothing under a parent that only has a min-height
        ...(isPercentage ? { flexGrow: 1, minHeight: 0 } : {}),
    },
});
