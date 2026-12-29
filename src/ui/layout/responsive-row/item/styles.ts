import { mergeStyleSets } from "@fluentui/react";

export const getResponsiveRowItemStyles = () => mergeStyleSets({
    //draws no box of its own, so what it holds lays out as if it were not there
    responsiveRowItem: {
        display: 'contents',
        //a Fluent layer leaves an empty span where it renders, which the row's gap would make room for
        '& > .ms-layer': {
            display: 'none',
        },
    },
    hidden: {
        display: 'none',
    },
});
