import { ITheme, mergeStyleSets } from '@fluentui/react'

const MONOSPACE = 'Consolas, Menlo, monospace'

export const getIntroductionPageStyles = (theme: ITheme) => mergeStyleSets({
    packageName: {
        fontFamily: MONOSPACE,
        fontSize: 14,
        fontWeight: 600,
        color: theme.palette.themePrimary,
    },
    heroTitle: {
        margin: 0,
        ...theme.fonts.xxLarge,
        lineHeight: '1.25',
        fontWeight: 600,
        '@media (max-width: 640px)': {
            ...theme.fonts.xLarge,
        },
    },
    heroText: {
        ...theme.fonts.large,
        fontWeight: 400,
        lineHeight: '1.55',
        color: theme.semanticColors.bodyText,
    },
    install: {
        maxWidth: '100%',
        borderRadius: theme.effects.roundedCorner4,
        border: `1px solid ${theme.semanticColors.bodyDivider}`,
        background: theme.palette.neutralLighterAlt,
    },
    installText: {
        whiteSpace: 'nowrap',
        fontFamily: MONOSPACE,
        fontSize: 13,
    },
    prompt: {
        marginRight: 8,
        userSelect: 'none',
        color: theme.palette.neutralSecondary,
    },
    code: {
        margin: 0,
        fontFamily: MONOSPACE,
        fontSize: 12,
        lineHeight: 18,
        color: theme.semanticColors.bodyText,
    },
    codeKeyword: {
        color: theme.palette.themeDarkAlt,
    },
    codeTag: {
        fontWeight: 600,
        color: theme.palette.themeDarkAlt,
    },
    codeString: {
        color: theme.semanticColors.bodyText,
    },
    cell: {
        flexGrow: 1,
    },
    startPreview: {
        //the app covers its window, which this box stands in for
        contain: 'layout',
    },
    sourceTitle: {
        ...theme.fonts.mediumPlus,
        fontWeight: 600,
    },
    rung: {
        minWidth: 'min(100%, 260px)',
        borderRadius: 8,
        textDecoration: 'none',
        fontWeight: 600,
        color: theme.palette.white,
        ':hover': { filter: 'brightness(1.1)' },
        ':focus-visible': { outline: `2px solid ${theme.palette.themePrimary}`, outlineOffset: 2 },
    },
    rungCost: {
        ...theme.fonts.small,
        color: 'inherit',
        opacity: 0.85,
    },
    cardCode: {
        padding: '4px 10px',
        borderRadius: theme.effects.roundedCorner4,
        fontFamily: MONOSPACE,
        fontSize: 13,
        background: theme.palette.neutralLighter,
    },
    //the last row keeps the width of the others
    apps: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 260px), 1fr))',
        gap: 20,
    },
})
