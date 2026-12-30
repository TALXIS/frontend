import { mergeStyleSets } from "@fluentui/react";

//a Fluent layer leaves an empty span where it renders, which the row's gap would make room for
const HIDDEN_LAYER_HOSTS = {
    '& > .ms-layer': {
        display: 'none',
    },
};

export const getFitRowItemStyles = (minWidth = 0, fill = false) => mergeStyleSets({
    //draws no box of its own, so what it holds lays out as if it were not there
    fitRowItem: {
        ...HIDDEN_LAYER_HOSTS,
        display: 'contents',
    },
    sizedFitRowItem: {
        ...HIDDEN_LAYER_HOSTS,
        display: 'flex',
        alignItems: 'center',
        minWidth,
        //the high grow factor hands it the free space ahead of an item that fills
        ...(fill ? { flex: `1 1 ${minWidth}px` } : { flex: '1000 1 0', maxWidth: 'max-content' }),
        '& > *': {
            minWidth: 0,
            ...(fill ? { flex: '1 1 auto' } : {}),
        },
    },
    hidden: {
        display: 'none',
    },
});
