import { FontWeights, getFocusStyle, ITheme, mergeStyleSets } from "@fluentui/react";
import { getTextColorForBackground } from "@theme";

const MIN_SIZE = 32;
const MAX_SIZE = 56;
const RING_WIDTH = 4;
//a badge of this many records is as large as it gets
const LARGEST_COUNT = 1000;

const getSize = (count: number): number => {
    const share = Math.min(1, Math.log10(Math.max(count, 1)) / Math.log10(LARGEST_COUNT));
    return Math.round(MIN_SIZE + (MAX_SIZE - MIN_SIZE) * share);
};

export const getBadgeStyles = (theme: ITheme, count: number) => {
    const size = getSize(count) - 2 * RING_WIDTH;
    const { themePrimary } = theme.palette;
    return mergeStyleSets({
        badge: [getFocusStyle(theme, { borderColor: 'transparent' }), {
            position: 'relative',
            boxSizing: 'border-box',
            minWidth: size,
            height: size,
            margin: RING_WIDTH,
            padding: '0 4px',
            border: 'none',
            borderRadius: size,
            background: themePrimary,
            color: getTextColorForBackground(themePrimary),
            fontFamily: 'inherit',
            fontSize: 12,
            fontWeight: FontWeights.semibold,
            cursor: 'pointer',
            selectors: {
                '::before': {
                    content: '""',
                    position: 'absolute',
                    inset: -RING_WIDTH,
                    borderRadius: size,
                    border: `${RING_WIDTH}px solid ${themePrimary}`,
                    opacity: 0.3,
                },
            },
        }],
    });
};
