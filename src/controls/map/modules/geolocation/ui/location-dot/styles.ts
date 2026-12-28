import { ITheme, mergeStyleSets } from "@fluentui/react";

const DOT_SIZE = 18;

export const getLocationDotStyles = (theme: ITheme) => {
    return mergeStyleSets({
        dot: {
            width: DOT_SIZE,
            height: DOT_SIZE,
            boxSizing: 'border-box',
            borderRadius: '50%',
            background: theme.palette.themePrimary,
            border: `3px solid ${theme.palette.white}`,
            boxShadow: theme.effects.elevation8,
        },
    });
};
