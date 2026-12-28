import { ITheme, keyframes, mergeStyleSets } from "@fluentui/react";

const DOT_SIZE = 18;
const BORDER_WIDTH = 3;
const PULSE_SIZE = 14;

const PULSE = keyframes({
    '0%': { boxShadow: '0 0 0 0 currentColor', opacity: 0.6 },
    '70%, 100%': { boxShadow: `0 0 0 ${PULSE_SIZE}px currentColor`, opacity: 0 },
});

export const getDotStyles = (theme: ITheme) => {
    return mergeStyleSets({
        dot: {
            position: 'relative',
            width: DOT_SIZE,
            height: DOT_SIZE,
            boxSizing: 'border-box',
            borderRadius: '50%',
            color: theme.palette.themePrimary,
            background: theme.palette.themePrimary,
            border: `${BORDER_WIDTH}px solid ${theme.palette.white}`,
            boxShadow: theme.effects.elevation8,
            '::after': {
                content: '""',
                position: 'absolute',
                inset: -BORDER_WIDTH,
                borderRadius: '50%',
                animation: `${PULSE} 2s ease-out infinite`,
            },
            '@media (prefers-reduced-motion: reduce)': {
                '::after': {
                    animation: 'none',
                },
            },
        },
    });
};
