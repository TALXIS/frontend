import { ITheme, mergeStyleSets } from '@fluentui/react'

const MAX_WIDTHS = {
    narrow: 1248,
    wide: 1648,
    full: undefined,
}

export type PageWidth = keyof typeof MAX_WIDTHS

export const getPageStyles = (theme: ITheme, width: PageWidth) => mergeStyleSets({
    page: {
        width: '100%',
        maxWidth: MAX_WIDTHS[width],
        margin: '0 auto',
        padding: '24px 24px 48px',
        color: theme.semanticColors.bodyText,
        '@media (max-width: 640px)': {
            padding: '16px 12px 32px',
        },
    },
})
