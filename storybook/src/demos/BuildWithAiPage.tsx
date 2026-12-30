import React from 'react'
import Editor from '@monaco-editor/react'
import { Dropdown, Icon, IconButton, ITheme, mergeStyleSets, PrimaryButton, Text } from '@fluentui/react'
import { Card, Flex, useTheme } from '@talxis/frontend'
import { baseEditorOptions, useMonacoTheme } from '../form/shared/monacoEditor'
import { storyHref, toStoryId } from './demo'
import { Page } from '../guides/page'
import { PageHeader } from '../guides/page-header'
import { PageSection } from '../guides/page-section'
import { ChatApps } from './chat-apps'

const SKILL = import.meta.glob('../../../agent/SKILL.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>
const REFERENCES = import.meta.glob('../../../agent/references/*.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>

const KNOWLEDGE: { name: string, text: string }[] = [
    ...Object.values(SKILL).map(text => ({ name: 'SKILL.md', text })),
    ...Object.entries(REFERENCES).sort(([a], [b]) => a.localeCompare(b)).map(([path, text]) => ({ name: path.split('/').pop()!, text })),
]

const getStyles = (theme: ITheme) => mergeStyleSets({
    step: {
        ':not(:first-child)': { borderTop: `1px solid ${theme.semanticColors.bodyDivider}` },
    },
    stepNumber: {
        width: 28,
        height: 28,
        flexShrink: 0,
        borderRadius: '50%',
        fontWeight: 600,
        color: theme.palette.white,
        background: theme.palette.themePrimary,
    },
    stepTitle: {
        ...theme.fonts.mediumPlus,
        fontWeight: 600,
    },
    stepBody: {
        flexGrow: 4,
    },
    command: {
        maxWidth: 560,
        borderRadius: theme.effects.roundedCorner4,
        border: `1px solid ${theme.semanticColors.bodyDivider}`,
        background: theme.palette.neutralLighterAlt,
    },
    commandText: {
        whiteSpace: 'pre',
        fontFamily: 'Consolas, Menlo, monospace',
        fontSize: 13,
    },
    //the last row keeps the width of the others
    prompts: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 300px), 1fr))',
        gap: '8px 24px',
    },
    promptIcon: {
        marginTop: 3,
        color: theme.palette.themePrimary,
    },
})

const INSTALL = 'npm install @talxis/frontend'

const Command = (props: { text: string }) => {
    const theme = useTheme()
    const styles = React.useMemo(() => getStyles(theme), [theme])
    const [isCopied, setIsCopied] = React.useState(false)
    const copy = async () => {
        await navigator.clipboard?.writeText(props.text)
        setIsCopied(true)
        window.setTimeout(() => setIsCopied(false), 1500)
    }
    return <Flex.Row align='center' gap={4} padding='0 0 0 12px' className={styles.command}>
        <Flex.Fill overflow='auto'><code className={styles.commandText}>{props.text}</code></Flex.Fill>
        <IconButton iconProps={{ iconName: isCopied ? 'CheckMark' : 'Copy' }} title='Copy' ariaLabel={`Copy ${props.text}`} onClick={copy} />
    </Flex.Row>
}

const EXAMPLE_PROMPTS = [
    'Add a deals list with views for open and won deals, inline editing and a total under the amount.',
    'Lock every closed deal in the grid so nobody can edit it, and grey its row out.',
    'Write a grid module that highlights rows whose due date has passed, and add it to the tasks grid.',
    'Draw the customers on a map with pins in the colour of their segment.',
    'Translate the whole UI into Czech.',
]

/** How to give coding agents the knowledge base, and how to connect the docs assistant. */
export const BuildWithAiPage = () => {
    const theme = useTheme()
    const styles = React.useMemo(() => getStyles(theme), [theme])
    const monacoTheme = useMonacoTheme()
    const [fileName, setFileName] = React.useState<string | undefined>(KNOWLEDGE[0]?.name)
    const file = KNOWLEDGE.find(candidate => candidate.name === fileName)

    const renderStep = (number: number, title: string, children: React.ReactNode) => <Flex.Row wrap align='center' gap='8px 16px' padding='16px 20px' className={styles.step} role='listitem'>
        <Flex.Row align='center' justify='center' className={styles.stepNumber}>{number}</Flex.Row>
        <Flex.Fill minWidth={200}><Text className={styles.stepTitle}>{title}</Text></Flex.Fill>
        <Flex.Column fill gap={6} minWidth={260} className={styles.stepBody}>{children}</Flex.Column>
    </Flex.Row>

    return <Page width='narrow'>
        <PageHeader title='Build with AI' lead='The package ships its own manual for AI, so your agent builds with the library, not around it.' />

        <PageSection title='One request, one app' lead='A chat wrote each of these from one sentence and this manual. Nobody touched the code.'>
            <ChatApps />
            <Card.Root>
                <Card.Body>
                    <Flex.Row wrap align='center' gap={16}>
                        <Flex.Fill minWidth={240}><Text>Say what you want, copy the prompt into any AI chat, paste its reply back. No key needed.</Text></Flex.Fill>
                        <PrimaryButton iconProps={{ iconName: 'TestBeaker' }} text='Try your own in the playground' onClick={() => window.open(storyHref(toStoryId('Playground', 'Playground')), '_top')} />
                    </Flex.Row>
                </Card.Body>
            </Card.Root>
        </PageSection>

        <PageSection title='In your project'>
            <Card.Root components={{ onRender: listProps => <div {...listProps} role='list' /> }}>
                {renderStep(1, 'Install', <Command text={INSTALL} />)}
                {renderStep(2, 'Give your agent the manual', <>
                    <Command text='npx talxis-frontend-agent' />
                    <Text>Works with Claude Code, Copilot, Cursor and Codex.</Text>
                </>)}
                {renderStep(3, 'Ask for what you need', <div role='list' className={styles.prompts}>
                    {EXAMPLE_PROMPTS.map(prompt => <Flex.Row key={prompt} align='start' gap={8} role='listitem'>
                        <Icon iconName='Lightbulb' className={styles.promptIcon} />
                        <Text>{prompt}</Text>
                    </Flex.Row>)}
                </div>)}
            </Card.Root>
        </PageSection>

        <PageSection title='The knowledge base'>
            <Card.Root>
                <Card.Header>
                    <Card.Header.Start>
                        <Icon iconName='TextDocument' />
                        <Dropdown
                            styles={{ root: { width: 280 } }}
                            ariaLabel='File'
                            selectedKey={fileName}
                            options={KNOWLEDGE.map(candidate => ({ key: candidate.name, text: candidate.name }))}
                            onChange={(_event, option) => setFileName(option && String(option.key))} />
                    </Card.Header.Start>
                </Card.Header>
                <Editor height='560px' language='markdown' value={file?.text ?? ''} theme={monacoTheme} options={{ ...baseEditorOptions, readOnly: true, domReadOnly: true, lineNumbers: 'off', padding: { top: 12, bottom: 12 } }} />
            </Card.Root>
        </PageSection>
    </Page>
}
