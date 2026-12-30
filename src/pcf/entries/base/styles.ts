import { mergeStyleSets } from '@fluentui/react';
import { getFlexStyles } from '@ui/layout';

export const getPcfReactEntryStyles = (height?: string) => mergeStyleSets({
    container: {
        ...getFlexStyles({ direction: 'column', height }),
        flexGrow: 1,
        minHeight: 0,
        maxHeight: height,
    },
});
