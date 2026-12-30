import { mergeStyleSets } from '@fluentui/react';

export const getAppStyles = (height?: string) => mergeStyleSets({
    app: {
        //unlike the column's own `overflow`, keeps a part that fills from growing with its content
        overflow: height === 'auto' ? undefined : 'auto',
        ...(height ? {} : {
            position: 'fixed',
            inset: 0,
            //a fixed box prints one page
            '@media print': {
                position: 'static',
                height: 'auto',
                overflow: 'visible',
            },
        }),
    },
});
