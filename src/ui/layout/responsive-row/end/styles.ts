import { mergeStyleSets } from "@fluentui/react";

export const getResponsiveRowEndStyles = () => mergeStyleSets({
    //its parts share the row's lines, so they fold and wrap one by one beside the other region's
    responsiveRowEnd: {
        display: 'contents',
        //the first part that draws anything pushes the region against the right
        '& > :not(:empty):not(:not(:empty) ~ *) > *': {
            marginLeft: 'auto',
        },
    },
});
