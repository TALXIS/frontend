import { mergeStyleSets } from "@fluentui/react";
import type { IRegion } from "../../region";

export const getFitRowGroupStyles = (region: IRegion) => mergeStyleSets({
    //its items share the row's lines, so they fold and wrap one by one beside the other group's
    fitRowGroup: {
        display: 'contents',
        ...(region === 'end' ? {
            //the first item that draws anything pushes the group right, by its own box or by its part's
            '& > :not(:empty):not(:not(:empty) ~ *), & > :not(:empty):not(:not(:empty) ~ *) > *': {
                marginLeft: 'auto',
            },
        } : {}),
    },
});
