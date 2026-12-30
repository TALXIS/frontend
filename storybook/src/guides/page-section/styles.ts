import { ITheme, mergeStyleSets } from '@fluentui/react'

export const getPageSectionStyles = (theme: ITheme) => mergeStyleSets({
    section: {
        scrollMarginTop: 16,
    },
    title: {
        margin: 0,
        ...theme.fonts.large,
        lineHeight: '1.3',
        fontWeight: 600,
    },
    lead: {
        ...theme.fonts.medium,
        lineHeight: 20,
        maxWidth: 900,
        color: theme.semanticColors.bodyText,
        'code': {
            fontFamily: 'Consolas, Menlo, monospace',
            fontSize: 13,
            padding: '0 4px',
            borderRadius: 3,
            background: theme.palette.neutralLighter,
        },
    },
})
