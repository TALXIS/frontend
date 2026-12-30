import { mergeStyleSets } from "@fluentui/react";

export const getCardHeaderStyles = () => mergeStyleSets({
    cardHeader: {
        //centres a header lower than its minimum, such as a title alone
        display: 'grid',
        gridTemplateColumns: 'minmax(0, 1fr)',
        alignContent: 'center',
        padding: '8px 16px',
        //as tall as a header button, whatever the header holds
        boxSizing: 'content-box',
        minHeight: 32,
    },
});
