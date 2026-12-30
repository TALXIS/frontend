import { mergeStyleSets } from "@fluentui/react";

const MIN_HEIGHT = 200;

export const getContainerStyles = (isFilled: boolean) => mergeStyleSets({
    container: {
        //the loading overlay covers the nearest positioned element
        position: 'relative',
        width: '100%',
        minWidth: 0,
        minHeight: isFilled ? MIN_HEIGHT : undefined,
    },
});
