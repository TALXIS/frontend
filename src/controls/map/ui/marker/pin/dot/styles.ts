import { ITheme, mergeStyleSets } from "@fluentui/react";

const DOT_SIZE = 10;

export const getMarkerDotStyles = (theme: ITheme) => {
    return mergeStyleSets({
        dot: {
            width: DOT_SIZE,
            height: DOT_SIZE,
            borderRadius: '50%',
            background: theme.palette.themePrimary,
        },
    });
};
