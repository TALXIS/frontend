import { mergeStyleSets } from "@fluentui/react";

const SWATCH_SIZE = 12;

export const getLegendSwatchStyles = () => {
    return mergeStyleSets({
        swatch: {
            flexShrink: 0,
            width: SWATCH_SIZE,
            height: SWATCH_SIZE,
            borderRadius: '50%',
        },
    });
};
