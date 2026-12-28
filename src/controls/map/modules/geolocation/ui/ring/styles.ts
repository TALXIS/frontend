import { ITheme, mergeStyleSets } from "@fluentui/react";

export const getRingStyles = (theme: ITheme) => {
    return mergeStyleSets({
        ring: {
            position: 'absolute',
            zIndex: -1,
            boxSizing: 'border-box',
            borderRadius: '50%',
            border: `1px solid ${theme.palette.themePrimary}`,
            opacity: 0.4,
            '::before': {
                content: '""',
                position: 'absolute',
                inset: 0,
                borderRadius: '50%',
                background: theme.palette.themePrimary,
                opacity: 0.4,
            },
        },
    });
};
