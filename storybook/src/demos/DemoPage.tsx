import React from 'react'
import { ITheme, Link, mergeStyleSets, Text } from '@fluentui/react'
import { Flex, useTheme } from '@talxis/frontend'
import { GridExampleRunner } from '../grid/GridExampleRunner'
import { IDemo, storyHref } from './demo'
import { createProjectFiles } from './project'
import { Page } from '../guides/page'
import { PageHeader } from '../guides/page-header'
import { PageSection } from '../guides/page-section'
import { LicenceNote } from '../guides/licence-note'
import { ProjectFiles } from './ProjectFiles'

const NO_EXTRAS = () => ({})

const getStyles = (theme: ITheme) => mergeStyleSets({
    runner: {
        minHeight: 600,
    },
    nav: {
        borderTop: `1px solid ${theme.semanticColors.bodyDivider}`,
    },
})

const toPackageName = (title: string) => title.toLowerCase().replace(/[^a-z0-9]+/g, '-')

export interface IDemoPageProps {
    demo: IDemo
    previous?: IDemo
    next?: IDemo
}

/** A demo app with its tour, its code, the AI assistant beside it, and the project that runs it. */
export const DemoPage = (props: IDemoPageProps) => {
    const theme = useTheme()
    const { demo } = props
    const styles = React.useMemo(() => getStyles(theme), [theme])
    const extras = (demo.useRunnerExtras ?? NO_EXTRAS)()
    const projectFiles = React.useMemo(() => createProjectFiles({ name: toPackageName(demo.title), files: demo.files, appProps: demo.appProps }), [demo])

    return <Page gap={24}>
        <PageHeader title={demo.title} lead={demo.pitch}>
            <Text>{demo.features.join(' · ')}</Text>
        </PageHeader>
        <LicenceNote files={demo.files} />
        <section className={styles.runner} aria-label={demo.title}>
            <GridExampleRunner
                {...extras}
                seedCode={demo.files}
                dataset={demo.dataset}
                tabs={demo.dataset ? ['preview', 'code', 'data'] : ['preview', 'code']}
                demo={demo.demo}
                assistant={{ suggestions: demo.suggestions, knowledge: demo.knowledge }} />
        </section>
        <PageSection title='Your app' lead={<>Built with <code>{demo.builtWith.join(', ')}</code>. Run it with <code>npm install &amp;&amp; npm run dev</code>.</>}>
            <ProjectFiles files={projectFiles} />
        </PageSection>
        <Flex.Row justify='space-between' gap={12} padding='16px 0 0' className={styles.nav}>
            {props.previous ? <Link href={storyHref(props.previous.id)} target='_top'>← {props.previous.title}</Link> : <span />}
            {props.next ? <Link href={storyHref(props.next.id)} target='_top'>{props.next.title} →</Link> : <span />}
        </Flex.Row>
    </Page>
}
