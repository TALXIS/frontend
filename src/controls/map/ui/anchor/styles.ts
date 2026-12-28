import { mergeStyleSets } from "@fluentui/react";

export const getAnchorStyles = () => {
    return mergeStyleSets({
        container: {
            //no size, so every library's own marker anchor lands on the same spot
            width: 0,
            height: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            pointerEvents: 'none',
            isolation: 'isolate',
            selectors: {
                '> *': {
                    flexShrink: 0,
                },
            },
        },
    });
};
