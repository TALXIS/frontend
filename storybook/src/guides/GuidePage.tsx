import React from 'react'
import { Icon, IconButton, ITheme, Link, mergeStyleSets, Text } from '@fluentui/react'
import { Flex, useTheme } from '@talxis/frontend'
import { GridExampleRunner } from '../grid/GridExampleRunner'
import { storyHref, toStoryId } from '../demos/demo'
import { getSubpages, GUIDES, IGuide } from './guide'
import { Page } from './page'
import { PageHeader } from './page-header'
import { PageSection } from './page-section'
import { LicenceNote } from './licence-note'

const getStyles = (theme: ITheme) => mergeStyleSets({
    imports: {
        maxWidth: '100%',
        borderRadius: theme.effects.roundedCorner4,
        border: `1px solid ${theme.semanticColors.bodyDivider}`,
        background: theme.semanticColors.bodyBackground,
    },
    importsBox: {
        scrollbarWidth: 'none',
    },
    importsCode: {
        whiteSpace: 'pre',
        fontFamily: 'Consolas, Menlo, monospace',
        fontSize: 13,
        lineHeight: 22,
    },
    codeKeyword: {
        color: theme.palette.themePrimary,
    },
    codeString: {
        color: theme.semanticColors.bodyText,
    },
    subpageLink: {
        fontWeight: 600,
    },
    nav: {
        borderTop: `1px solid ${theme.semanticColors.bodyDivider}`,
    },
})

const renderInline = (text: string) => text.split(/(`[^`]+`)/).map((part, index) => part.startsWith('`') && part.endsWith('`')
    ? <code key={index}>{part.slice(1, -1)}</code>
    : <React.Fragment key={index}>{part}</React.Fragment>)

const renderImports = (imports: string, styles: ReturnType<typeof getStyles>) => imports.split(/(\bimport\b|\bfrom\b|'[^']*')/).map((part, index) => {
    const className = part === 'import' || part === 'from' ? styles.codeKeyword : part.startsWith("'") ? styles.codeString : undefined
    return <span key={index} className={className}>{part}</span>
})

const anchorOf = (title: string) => title.toLowerCase().replace(/[^a-z0-9]+/g, '-')

export interface IGuidePageProps {
    guide: IGuide
}

/** A field, control or customisation: what it is, then one live, editable example per thing it does. */
export const GuidePage = (props: IGuidePageProps) => {
    const theme = useTheme()
    const { guide } = props
    const styles = React.useMemo(() => getStyles(theme), [theme])
    const index = GUIDES.indexOf(guide)
    const previous = GUIDES[index - 1]
    const next = GUIDES[index + 1]
    const subpages = getSubpages(guide)
    const labelOf = (other: IGuide) => other.parent ? `${other.parent}: ${other.title}` : other.title

    React.useEffect(() => {
        const hash = (() => {
            try {
                return window.parent.location.hash
            } catch {
                return window.location.hash
            }
        })()
        const target = hash && document.getElementById(decodeURIComponent(hash.slice(1)))
        if (target) {
            window.setTimeout(() => target.scrollIntoView({ behavior: 'smooth' }), 600)
        }
    }, [guide.id])

    const [isImportCopied, setIsImportCopied] = React.useState(false)
    const copyImports = async () => {
        await navigator.clipboard?.writeText(guide.imports)
        setIsImportCopied(true)
        window.setTimeout(() => setIsImportCopied(false), 1500)
    }

    return <Page>
        <PageHeader
            title={guide.title}
            lead={renderInline(guide.lead)}>
            <Flex.Row align='center' gap={4} padding='4px 4px 4px 14px' className={styles.imports}>
                <Flex.Fill overflow='auto' className={styles.importsBox}><code className={styles.importsCode}>{renderImports(guide.imports, styles)}</code></Flex.Fill>
                <IconButton iconProps={{ iconName: isImportCopied ? 'CheckMark' : 'Copy' }} title='Copy the import' ariaLabel='Copy the import' onClick={copyImports} />
            </Flex.Row>
        </PageHeader>
        {guide.sections.map(section => <PageSection key={section.title} id={anchorOf(section.title)} title={section.title} lead={renderInline(section.text)}>
            <LicenceNote files={section.files} />
            <GridExampleRunner
                seedCode={section.files}
                tabs={['preview', 'code']}
                editorHeight='480px'
                assistant={{ suggestions: section.suggestions, knowledge: guide.knowledge }}
                demo={section.demo} />
        </PageSection>)}
        {subpages.length > 0 && <Flex.Row wrap align='baseline' gap={12}>
            <Text>More on {guide.title}:</Text>
            {subpages.map(subpage => <Link key={subpage.id} className={styles.subpageLink} href={storyHref(subpage.id)} target='_top'><Icon iconName={subpage.iconName} /> {subpage.title}</Link>)}
        </Flex.Row>}
        {(guide.usedIn?.length ?? 0) > 0 && <Flex.Row wrap align='baseline' gap={12}>
            <Text>See it in an app:</Text>
            {guide.usedIn!.map(title => <Link key={title} href={storyHref(toStoryId(`Example apps/${title}`, title))} target='_top'>{title}</Link>)}
        </Flex.Row>}
        <Flex.Row justify='space-between' gap={12} padding='16px 0 0' className={styles.nav}>
            {previous ? <Link href={storyHref(previous.id)} target='_top'>← {labelOf(previous)}</Link> : <span />}
            {next ? <Link href={storyHref(next.id)} target='_top'>{labelOf(next)} →</Link> : <span />}
        </Flex.Row>
    </Page>
}
