import React from 'react'
import { DefaultButton, Icon, IconButton, PrimaryButton, Text } from '@fluentui/react'
import { Card, Flex, useTheme } from '@talxis/frontend'
import { IDemo, storyHref } from '../demos/demo'
import { GUIDES, IGuideGroup } from './guide'
import { getIntroductionPageStyles } from './introduction/styles'
import { GridTile } from './introduction/gallery/GridTile'
import { PlanTile } from './introduction/gallery/PlanTile'
import { MapTile } from './introduction/gallery/MapTile'
import { FormTile } from './introduction/gallery/FormTile'
import { ChecklistTile } from './introduction/gallery/ChecklistTile'
import { DealsApp } from './introduction/DealsApp'
import { LazyMount } from './introduction/lazy-mount'
import { IconSquare } from './introduction/icon-square'
import { LinkCard } from './introduction/link-card'
import { Tile } from './introduction/tile'
import { Page } from './page'
import { PageSection } from './page-section'
import DEALS_APP from './introduction/DealsApp.tsx?raw'

const INSTALL = 'npm install @talxis/frontend'

interface ITile {
    title: string
    label: string
    iconName: string
    guide: string
    Preview: React.ComponentType
    height: string
}

//two of them beside each other at most
const HALF_MIN_WIDTH = 400
const HALF_HEIGHT = '410px'

const WIDE_TILES: ITile[] = [
    { title: 'Grid', label: 'Switch views, edit in place, colour by value, total any column', iconName: 'Table', guide: 'Grid', Preview: GridTile, height: '630px' },
    { title: 'Task plan and Gantt', label: 'Drag bars, link tasks, plan in a tree', iconName: 'Timeline', guide: 'Task grid and Gantt', Preview: PlanTile, height: '580px' },
]

const HALF_TILES: ITile[] = [
    { title: 'Map', label: 'Records as pins, in sync with a list', iconName: 'MapPin', guide: 'Map', Preview: MapTile, height: HALF_HEIGHT },
    { title: 'Form and fields', label: 'A field for every data type, laid out for you', iconName: 'ContactCard', guide: 'Form', Preview: FormTile, height: HALF_HEIGHT },
    { title: 'Checklist', label: 'Tick, rename and reorder over any data', iconName: 'CheckList', guide: 'Checklist', Preview: ChecklistTile, height: HALF_HEIGHT },
]

const SOURCES = [
    { title: 'In memory', label: 'An array of records, for a prototype or a test', iconName: 'Table' },
    { title: 'Dataverse', label: 'A view or a query, with its columns and permissions', iconName: 'CloudDownload' },
    { title: 'Your own API', label: 'Load and save the way your backend needs', iconName: 'Code' },
]

const RUNGS: { title: string, cost: string, guide?: string }[] = [
    { title: 'Props', cost: 'one line' },
    { title: 'Theming', cost: 'a provider', guide: 'Theming' },
    { title: 'Slots', cost: 'redraw a piece', guide: 'Slots' },
    { title: 'Hooks', cost: 'change a decision', guide: 'Hooks' },
    { title: 'Modules', cost: 'add a feature', guide: 'Modules' },
    { title: 'A control of your own', cost: 'build it', guide: 'A control of your own' },
]

const TOKEN_PATTERN = /('[^']*'|\b(?:import|from|export|const|async|new)\b|<\/?[A-Z][\w.]*|\/?>)/

const go = (storyId: string) => {
    window.open(storyHref(storyId), '_top')
}

export interface IIntroductionPageProps {
    apps: IDemo[]
    playgroundId: string
    buildWithAiId: string
}

/** The landing page: the controls working, and how to start. */
export const IntroductionPage = (props: IIntroductionPageProps) => {
    const theme = useTheme()
    const styles = React.useMemo(() => getIntroductionPageStyles(theme), [theme])
    const guideId = (group: IGuideGroup, title: string) => GUIDES.find(guide => guide.group === group && guide.title === title && !guide.parent)!.id

    const [isCopied, setIsCopied] = React.useState(false)
    const [isCodeCopied, setIsCodeCopied] = React.useState(false)
    const tokenClass = (token: string) => token.startsWith("'") ? styles.codeString : token.startsWith('<') || token.endsWith('>') ? styles.codeTag : styles.codeKeyword
    const highlight = (code: string) => code.trimEnd().split(TOKEN_PATTERN).map((part, index) => index % 2 === 1
        ? <span key={index} className={tokenClass(part)}>{part}</span>
        : part)

    const copyInstall = async () => {
        await navigator.clipboard.writeText(INSTALL)
        setIsCopied(true)
        window.setTimeout(() => setIsCopied(false), 1500)
    }

    const copyCode = async () => {
        await navigator.clipboard.writeText(DEALS_APP)
        setIsCodeCopied(true)
        window.setTimeout(() => setIsCodeCopied(false), 1500)
    }

    const renderTile = (tile: ITile) => <Tile key={tile.title} title={tile.title} label={tile.label} iconName={tile.iconName} href={storyHref(guideId('Controls', tile.guide))} height={tile.height}>
        <LazyMount><tile.Preview /></LazyMount>
    </Tile>

    return <Page width='narrow'>
        <Flex.Column gap={20} components={{ onRender: headerProps => <header {...headerProps} /> }}>
            <Flex.Column gap={4}>
                <span className={styles.packageName}>@talxis/frontend</span>
                <h1 className={styles.heroTitle}>Business app frontend for Power Apps</h1>
            </Flex.Column>
            <Text className={styles.heroText}>
                Ready-made React components for the screens business apps are made of, so you spend your time on
                business logic instead of reinventing the flows every business app has, like querying, editing,
                validating and saving records. Use them in PCF controls for model-driven apps, build a whole code app
                with them, or add them to any other React app. The package ships with a guide for coding agents, so
                Claude Code, Copilot, Cursor or Codex know how to build with it from the first prompt.
            </Text>
            <Flex.Row wrap gap={12}>
                <PrimaryButton iconProps={{ iconName: 'Play' }} text='Play an example app' onClick={() => go(props.apps[0].id)} />
                <DefaultButton iconProps={{ iconName: 'Table' }} text='Explore the controls' onClick={() => go(guideId('Controls', 'Grid'))} />
                <Flex.Row align='center' gap={4} padding='0 0 0 12px' className={styles.install}>
                    <Flex.Fill overflow='auto'><code className={styles.installText}><span className={styles.prompt}>$</span>{INSTALL}</code></Flex.Fill>
                    <IconButton iconProps={{ iconName: isCopied ? 'CheckMark' : 'Copy' }} title='Copy' ariaLabel='Copy the install command' onClick={copyInstall} />
                </Flex.Row>
            </Flex.Row>
        </Flex.Column>

        <PageSection title='The controls'>
            {WIDE_TILES.map(renderTile)}
            <Flex.Row wrap gap={20}>
                {HALF_TILES.map(tile => <Flex.Column key={tile.title} fill minWidth={HALF_MIN_WIDTH}>{renderTile(tile)}</Flex.Column>)}
                <Flex.Column fill minWidth={HALF_MIN_WIDTH}>
                    <Tile title='Data' label='One data layer under every control' iconName='Database' href={storyHref(guideId('Controls', 'Data'))} height={HALF_HEIGHT}>
                        <Flex.Root justify='center' gap={28} padding='0 8px' role='list'>
                            {SOURCES.map(source => <Flex.Row key={source.title} align='center' gap={14} role='listitem'>
                                <IconSquare iconName={source.iconName} />
                                <Flex.Column fill>
                                    <Text className={styles.sourceTitle}>{source.title}</Text>
                                    <Text>{source.label}</Text>
                                </Flex.Column>
                            </Flex.Row>)}
                        </Flex.Root>
                    </Tile>
                </Flex.Column>
            </Flex.Row>
        </PageSection>

        <PageSection title='Make it yours' lead='Change any piece, from a prop to a control of your own. Start with the cheapest.'>
            <Tile title='Customise' label='Each step does more and costs more code' iconName='Edit' href={storyHref(guideId('Customise', 'Slots'))}>
                <Flex.Column gap={6} align='start'>
                    {RUNGS.map((rung, index) => <Flex.Row
                        key={rung.title}
                        align='center'
                        justify='space-between'
                        gap={10}
                        padding='9px 14px'
                        className={styles.rung}
                        style={{ width: `${50 + index * 10}%`, background: `color-mix(in srgb, ${theme.palette.themePrimary} ${45 + index * 11}%, ${theme.palette.themeDarker})` }}
                        components={{ onRender: rungProps => <a {...(rungProps as React.HTMLAttributes<HTMLElement>)} href={rung.guide ? storyHref(guideId('Customise', rung.guide)) : undefined} target='_top' /> }}>
                        {rung.title}<span className={styles.rungCost}>{rung.cost}</span>
                    </Flex.Row>)}
                </Flex.Column>
            </Tile>
            <Flex.Row wrap gap={20}>
                <Flex.Column fill minWidth={320}>
                    <LinkCard title='Build with AI' text='Your coding agent learns every control, prop and pattern.' iconName='Robot' href={storyHref(props.buildWithAiId)} action='Set up your agent'>
                        <code className={styles.cardCode}>npx talxis-frontend-agent</code>
                    </LinkCard>
                </Flex.Column>
                <Flex.Column fill minWidth={320}>
                    <LinkCard title='Playground' text='Write an app in the browser and run it, nothing to install.' iconName='TestBeaker' href={storyHref(props.playgroundId)} action='Open the playground' />
                </Flex.Column>
            </Flex.Row>
        </PageSection>

        <PageSection title='Start a new app' lead='Wrap your app in App once, then render any control.'>
            <Flex.Row wrap gap={20}>
                <Flex.Column fill minWidth={HALF_MIN_WIDTH}>
                    <Card.Root className={styles.cell}>
                        <Card.Header>
                            <Card.Header.Start><Icon iconName='FileCode' /><Card.Title>src/DealsApp.tsx</Card.Title></Card.Header.Start>
                            <Card.Header.End><IconButton iconProps={{ iconName: isCodeCopied ? 'CheckMark' : 'Copy' }} title='Copy' ariaLabel='Copy the file' onClick={copyCode} /></Card.Header.End>
                        </Card.Header>
                        <Card.Body><pre className={styles.code}>{highlight(DEALS_APP)}</pre></Card.Body>
                    </Card.Root>
                </Flex.Column>
                <Flex.Column fill minWidth={HALF_MIN_WIDTH}>
                    <Card.Root className={styles.cell}>
                        <Card.Header><Card.Header.Start><Icon iconName='View' /><Card.Title>What it draws</Card.Title></Card.Header.Start></Card.Header>
                        <Flex.Fill minHeight={240} className={styles.startPreview}><LazyMount><DealsApp /></LazyMount></Flex.Fill>
                    </Card.Root>
                </Flex.Column>
            </Flex.Row>
        </PageSection>

        <PageSection title='Example apps' lead='Whole apps built from the controls, each with a guided tour.'>
            <div className={styles.apps}>
                {props.apps.map(app => <LinkCard key={app.id} title={app.title} text={app.tagline} iconName={app.iconName} isIconFilled href={storyHref(app.id)} action={app.demo?.steps ? 'Play the tour' : 'Open the app'}>
                    <Text variant='small'>{app.features.slice(0, 4).join(' · ')}</Text>
                </LinkCard>)}
            </div>
        </PageSection>
    </Page>
}
