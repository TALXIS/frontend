import React from 'react'
import { ActionButton, Checkbox, DefaultButton, Dropdown, Icon, IconButton, ITheme, Link, mergeStyleSets, MessageBar, MessageBarButton, MessageBarType, PrimaryButton, Text, TextField } from '@fluentui/react'
import { Card, Flex, useTheme } from '@talxis/frontend'
import type { IGridExampleFile } from '../grid/GridLivePreview'
import { AI_KNOWLEDGE_TOPICS, applyAiFiles, createAiHandoffPrompt, getAiKnowledgeSize, getAiKnowledgeTitle, getDefaultAiKnowledge, getRequestedAiKnowledge, guessFileName, IAiKnowledgeTopic, parseAiReply } from './aiPrompt'

const getStyles = (theme: ITheme) => mergeStyleSets({
    icon: {
        color: theme.palette.themePrimary,
    },
    knowledgeList: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))',
        gap: 8,
        padding: '6px 0',
        maxHeight: 240,
        overflowY: 'auto',
    },
    suggestion: {
        height: 'auto',
        minHeight: 32,
        textAlign: 'left',
        '.ms-Button-label': {
            whiteSpace: 'normal',
            lineHeight: 18,
        },
    },
    user: {
        maxWidth: '90%',
        padding: '8px 12px',
        borderRadius: 12,
        background: theme.palette.themeLighter,
        color: theme.palette.neutralPrimary,
        whiteSpace: 'pre-wrap',
    },
    reply: {
        whiteSpace: 'pre-wrap',
        'code': {
            fontFamily: 'Consolas, Menlo, monospace',
            fontSize: 12,
            background: theme.palette.neutralLighter,
            padding: '0 3px',
            borderRadius: 3,
        },
    },
    file: {
        borderRadius: 10,
        fontSize: 12,
        background: theme.palette.neutralLighter,
        color: theme.semanticColors.bodyText,
    },
    composer: {
        //autoAdjustHeight grows the field with its text and hides the overflow
        '.ms-TextField-field': {
            maxHeight: 200,
            overflowY: 'auto',
        },
        '.ms-Button-label': {
            whiteSpace: 'nowrap',
        },
    },
    links: {
        '.ms-Button': {
            height: 24,
            padding: 0,
        },
    },
    stepNumber: {
        width: 22,
        height: 22,
        flexShrink: 0,
        borderRadius: '50%',
        fontSize: 12,
        fontWeight: 600,
        color: theme.palette.white,
        background: theme.palette.themePrimary,
    },
    stepDone: {
        background: theme.palette.green,
    },
    stepTitle: {
        fontWeight: 600,
        lineHeight: 22,
    },
    snippet: {
        margin: 0,
        padding: '4px 8px',
        borderRadius: 4,
        fontFamily: 'Consolas, Menlo, monospace',
        fontSize: 12,
        whiteSpace: 'pre',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        background: theme.palette.neutralLighter,
    },
})

interface ITurn {
    request: string
    reply: string
    status: 'awaiting-reply' | 'done'
    filesBefore?: IGridExampleFile[]
    isUndone?: boolean
    /** What the reader pastes into their chat. */
    prompt?: string
    /** The reference files the prompt carries. */
    knowledge?: IAiKnowledgeTopic[]
    isPromptCopied?: boolean
    /** The names of the files the reply wrote. */
    written?: string[]
}

interface IPendingCode {
    reply: string
    blocks: { code: string, target: string }[]
    /** Whether the code was pasted where the reader types a request. */
    isFromComposer: boolean
}

const PASTED_REQUEST = 'Pasted a reply'

/** Chats the reader can paste a prompt into. */
const HANDOFF_CHATS = [
    { text: 'Claude', href: 'https://claude.ai/new' },
    { text: 'ChatGPT', href: 'https://chatgpt.com/' },
]

export interface IAiAssistantPanelProps {
    files: IGridExampleFile[]
    onFilesChange: (files: IGridExampleFile[]) => void
    /** The preview's current compile or render error. */
    previewError: string | null
    /** Requests offered before the conversation starts. */
    suggestions?: string[]
    /** The reference files of the page, read before the others. */
    knowledge?: IAiKnowledgeTopic[]
    onClose?: () => void
}

const renderInline = (text: string) => text.split(/(`[^`]+`)/).map((part, index) => part.startsWith('`') && part.endsWith('`')
    ? <code key={index}>{part.slice(1, -1)}</code>
    : <React.Fragment key={index}>{part.replace(/\*\*(.+?)\*\*/g, '$1')}</React.Fragment>)

const copyText = async (text: string) => {
    try {
        await navigator.clipboard.writeText(text)
        return true
    } catch {
        const area = document.createElement('textarea')
        area.value = text
        area.style.position = 'fixed'
        area.style.opacity = '0'
        document.body.appendChild(area)
        area.select()
        try {
            return document.execCommand('copy')
        } catch {
            return false
        } finally {
            area.remove()
        }
    }
}

const describeSize = (length: number) => `about ${Math.max(1, Math.round(length / 4000))}k tokens`

/** A chat that rewrites the example's files from what the reader asks. */
export const AiAssistantPanel = (props: IAiAssistantPanelProps) => {
    const theme = useTheme()
    const styles = React.useMemo(() => getStyles(theme), [theme])
    const [turns, setTurns] = React.useState<ITurn[]>([])
    const [draft, setDraft] = React.useState('')
    const [pastedReply, setPastedReply] = React.useState('')
    const [pending, setPending] = React.useState<IPendingCode | null>(null)
    const [pickedKnowledge, setPickedKnowledge] = React.useState<IAiKnowledgeTopic[]>()
    const knowledge = pickedKnowledge ?? getDefaultAiKnowledge(props.knowledge, draft)
    const [isKnowledgeOpen, setIsKnowledgeOpen] = React.useState(false)
    const filesRef = React.useRef(props.files)
    filesRef.current = props.files
    const conversationRef = React.useRef<HTMLDivElement>(null)
    const lastTurn = turns[turns.length - 1]
    //the reader's chat has the rules and knowledge once it has answered
    const isNewChat = !turns.some(turn => turn.status === 'done' && turn.prompt)
    const showsFixOffer = !!props.previewError && !!lastTurn?.filesBefore && !lastTurn.isUndone

    React.useEffect(() => {
        conversationRef.current?.scrollTo({ top: conversationRef.current.scrollHeight })
    }, [turns])

    const updateLastTurn = (changes: Partial<ITurn>) => setTurns(current => current.map((turn, index) => index === current.length - 1 ? { ...turn, ...changes } : turn))

    const applyReply = (reply: string, extraFiles: IGridExampleFile[] = []) => {
        const written = [...parseAiReply(reply).files, ...extraFiles]
        const filesBefore = filesRef.current
        if (written.length > 0) {
            props.onFilesChange(applyAiFiles(filesBefore, written))
        }
        const result: Partial<ITurn> = { reply, status: 'done', written: written.map(file => file.name), filesBefore: written.length > 0 ? filesBefore : undefined }
        setTurns(current => {
            const last = current[current.length - 1]
            return last?.status === 'awaiting-reply'
                ? [...current.slice(0, -1), { ...last, ...result }]
                : [...current, { request: PASTED_REQUEST, ...result } as ITurn]
        })
    }

    //code without a file name waits for the reader to say where it goes
    const receiveReply = (reply: string, isFromComposer = false) => {
        const parsed = parseAiReply(reply)
        if (parsed.files.length === 0 && parsed.unnamed.length > 0) {
            setPending({ reply, isFromComposer, blocks: parsed.unnamed.map(code => ({ code, target: guessFileName(code, filesRef.current) })) })
            return
        }
        setPending(null)
        applyReply(reply)
    }

    const applyPending = () => {
        if (pending) {
            setPending(null)
            applyReply(pending.reply, pending.blocks.map(block => ({ name: block.target, code: block.code })))
        }
    }

    const cancelPending = () => {
        if (pending?.isFromComposer) {
            setDraft(current => current + pending.reply)
        }
        setPending(null)
    }

    const copyPrompt = async (prompt: string) => {
        const isPromptCopied = await copyText(prompt)
        updateLastTurn({ prompt, isPromptCopied })
    }

    const send = (request: string) => {
        const text = request.trim()
        if (!text) {
            return
        }
        setDraft('')
        const known = turns.flatMap(turn => turn.status === 'done' && turn.knowledge || [])
        const needed = isNewChat ? pickedKnowledge ?? getDefaultAiKnowledge(props.knowledge, text) : pickedKnowledge ?? getRequestedAiKnowledge(text)
        const sent = needed.filter(topic => !known.includes(topic))
        const prompt = createAiHandoffPrompt({ request: text, files: filesRef.current, previewError: props.previewError, knowledge: sent, isNewChat })
        setPastedReply('')
        setTurns(current => [...current.filter(turn => turn.status !== 'awaiting-reply'), { request: text, reply: '', status: 'awaiting-reply', prompt, knowledge: sent }])
        copyPrompt(prompt)
    }

    const applyPastedReply = (reply: string) => {
        if (reply.trim()) {
            setPastedReply('')
            receiveReply(reply)
        }
    }

    const isReply = (text: string) => {
        const parsed = parseAiReply(text)
        return parsed.files.length > 0 || parsed.unnamed.length > 0
    }

    const onReplyPaste = (event: React.ClipboardEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const reply = event.clipboardData.getData('text')
        if (isReply(reply)) {
            event.preventDefault()
            applyPastedReply(reply)
        }
    }

    const onComposerPaste = (event: React.ClipboardEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const reply = event.clipboardData.getData('text')
        if (!draft.trim() && isReply(reply)) {
            event.preventDefault()
            receiveReply(reply, true)
        }
    }

    const undo = (turnIndex: number) => {
        const turn = turns[turnIndex]
        if (turn.filesBefore) {
            props.onFilesChange(turn.filesBefore)
            setTurns(current => current.map((candidate, index) => index === turnIndex ? { ...candidate, isUndone: true } : candidate))
        }
    }

    //Storybook reads single keys typed on the page as its shortcuts
    const stopShortcuts = (event: React.KeyboardEvent) => event.stopPropagation()

    const onKeyDown = (event: React.KeyboardEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        stopShortcuts(event)
        if (event.key === 'Enter' && !event.shiftKey) {
            event.preventDefault()
            send(draft)
        }
    }

    const renderStep = (number: number, title: React.ReactNode, children: React.ReactNode, isDone = false) => <Flex.Row gap={8} align='start'>
        <Flex.Row align='center' justify='center' className={`${styles.stepNumber} ${isDone ? styles.stepDone : ''}`}>{isDone ? <Icon iconName='CheckMark' /> : number}</Flex.Row>
        <Flex.Column fill gap={4}>
            <Text className={styles.stepTitle}>{title}</Text>
            {children}
        </Flex.Column>
    </Flex.Row>

    const renderHandoff = (turn: ITurn) => <Card.Root><Card.Body><Flex.Column gap={12}>
        {renderStep(1, turn.isPromptCopied ? `Prompt copied, ${describeSize(turn.prompt!.length)}` : 'Copy this prompt', <>
            {!turn.isPromptCopied && <TextField multiline readOnly rows={4} value={turn.prompt} onFocus={event => event.currentTarget.select()} onKeyDown={stopShortcuts} />}
            <Text variant='small'>
                {isNewChat ? 'It holds your request, the code and the library\'s manual.' : 'It holds your request and the code.'}
            </Text>
            <Flex.Row wrap align='center' gap='0 12px' className={styles.links}>
                <ActionButton iconProps={{ iconName: 'Copy' }} text='Copy again' onClick={() => copyPrompt(turn.prompt!)} />
                {!isNewChat && <ActionButton
                    iconProps={{ iconName: 'Page' }}
                    text='Copy for a new chat'
                    onClick={() => copyPrompt(createAiHandoffPrompt({ request: turn.request, files: filesRef.current, previewError: props.previewError, knowledge: pickedKnowledge ?? getDefaultAiKnowledge(props.knowledge, turn.request), isNewChat: true }))} />}
            </Flex.Row>
        </>, turn.isPromptCopied)}
        {renderStep(2, isNewChat ? 'Paste it into a new chat' : 'Paste it into the same chat as before', <Flex.Row wrap align='center' gap='0 12px' className={styles.links}>
            {HANDOFF_CHATS.map(chat => <Link key={chat.href} href={chat.href} target='_blank' rel='noopener noreferrer'>Open {chat.text}</Link>)}
            <Text variant='small'>or any AI chat you use</Text>
        </Flex.Row>)}
        {renderStep(3, 'Paste its whole reply here', <>
            <TextField
                multiline
                rows={3}
                value={pastedReply}
                placeholder="Use the chat's copy button under its answer. The code updates as soon as you paste."
                onChange={(_event, value) => setPastedReply(value ?? '')}
                onPaste={onReplyPaste}
                onKeyDown={stopShortcuts} />
            {pastedReply.trim() && <Flex.Row>
                <PrimaryButton text='Apply the reply' onClick={() => applyPastedReply(pastedReply)} />
            </Flex.Row>}
        </>)}
    </Flex.Column></Card.Body></Card.Root>

    const firstLine = (code: string) => code.split('\n').find(line => line.trim() && !line.trim().startsWith('import ')) ?? code.split('\n')[0]

    const renderPending = (code: IPendingCode) => {
        const names = [...new Set([...props.files.map(file => file.name), ...code.blocks.map(block => block.target)])]
        return <Card.Root>
            <Card.Header>
                <Card.Header.Start><Card.Title>{code.blocks.length === 1 ? 'Which file is this code?' : 'Which files is this code?'}</Card.Title></Card.Header.Start>
            </Card.Header>
            <Card.Body><Flex.Column gap={8}>
            <Text variant='small'>The reply does not name its files. Check the guess, then apply.</Text>
            {code.blocks.map((block, index) => <div key={index}>
                <pre className={styles.snippet}>{firstLine(block.code)}</pre>
                <Dropdown
                    ariaLabel='File'
                    selectedKey={block.target}
                    options={names.map(name => ({ key: name, text: props.files.some(file => file.name === name) ? name : `${name} (new file)` }))}
                    onChange={(_event, option) => setPending({ ...code, blocks: code.blocks.map((candidate, candidateIndex) => candidateIndex === index ? { ...candidate, target: String(option!.key) } : candidate) })} />
            </div>)}
            </Flex.Column></Card.Body>
            <Card.Footer>
                <Card.Footer.End>
                    <PrimaryButton text='Apply' onClick={applyPending} />
                    <DefaultButton text='Cancel' onClick={cancelPending} />
                </Card.Footer.End>
            </Card.Footer>
        </Card.Root>
    }

    const toggleTopic = (topic: IAiKnowledgeTopic, isIncluded?: boolean) =>
        setPickedKnowledge(AI_KNOWLEDGE_TOPICS.filter(candidate => candidate === topic ? isIncluded : knowledge.includes(candidate)))

    const renderKnowledge = () => {
        const size = knowledge.reduce((total, topic) => total + getAiKnowledgeSize(topic), 0)
        return <Card.Ui.Footer>
            <Flex.Row align='center' justify='space-between' gap={8}>
                <Text>Teaches {knowledge.length} of {AI_KNOWLEDGE_TOPICS.length} parts, {describeSize(size)}</Text>
                <ActionButton
                    iconProps={{ iconName: isKnowledgeOpen ? 'ChevronUp' : 'Settings' }}
                    text={isKnowledgeOpen ? 'Done' : 'Choose'}
                    onClick={() => setIsKnowledgeOpen(current => !current)} />
            </Flex.Row>
            {isKnowledgeOpen && <>
                <div className={styles.knowledgeList}>
                    {AI_KNOWLEDGE_TOPICS.map(topic => <Checkbox
                        key={topic}
                        label={getAiKnowledgeTitle(topic)}
                        checked={knowledge.includes(topic)}
                        onChange={(_event, checked) => toggleTopic(topic, checked)} />)}
                </div>
                <Flex.Row align='center' gap={4}>
                    <ActionButton text='All' onClick={() => setPickedKnowledge(AI_KNOWLEDGE_TOPICS)} />
                    <ActionButton text='For this request' onClick={() => setPickedKnowledge(undefined)} />
                </Flex.Row>
            </>}
        </Card.Ui.Footer>
    }

    const renderTurn = (turn: ITurn, index: number) => {
        const reply = parseAiReply(turn.reply)
        const isLast = index === turns.length - 1
        const written = turn.written ?? reply.files.map(file => file.name)
        return <React.Fragment key={index}>
            <Flex.Row justify='end'><div className={styles.user}>{turn.request}</div></Flex.Row>
            <Flex.Column gap={6}>
                {turn.status === 'awaiting-reply' && renderHandoff(turn)}
                {reply.text && <Text className={styles.reply}>{renderInline(reply.text)}</Text>}
                {written.length > 0 && <Flex.Row wrap gap={4}>
                    {written.map(name => <Flex.Row key={name} align='center' gap={4} padding='2px 8px' className={styles.file}><Icon iconName={turn.isUndone ? 'Undo' : 'CheckMark'} />{name}</Flex.Row>)}
                </Flex.Row>}
                {turn.status === 'done' && written.length === 0 && turn.request === PASTED_REQUEST && <Text variant='small'>The reply had no code to apply.</Text>}
                {turn.filesBefore && !turn.isUndone && isLast && <Flex.Row>
                    <ActionButton iconProps={{ iconName: 'Undo' }} text='Undo this change' onClick={() => undo(index)} />
                </Flex.Row>}
            </Flex.Column>
        </React.Fragment>
    }

    return <Card.Root height='100%'>
        <Card.Header>
            <Card.Header.Start>
                <Icon iconName='Lightbulb' className={styles.icon} />
                <Card.Title>Ask AI</Card.Title>
            </Card.Header.Start>
            <Card.Header.End>
                {turns.length > 0 && <IconButton iconProps={{ iconName: 'Broom' }} title='Start a new conversation' onClick={() => setTurns([])} />}
                {props.onClose && <IconButton iconProps={{ iconName: 'ChromeClose' }} title='Close' onClick={props.onClose} />}
            </Card.Header.End>
        </Card.Header>
        <Card.Body components={{ onRender: bodyProps => <div {...bodyProps} ref={conversationRef} /> }}>
            <Flex.Column gap={12}>
                {turns.length === 0 && <>
                    <Text>Say what you want. You get a prompt for any AI chat; paste its reply here and it runs.</Text>
                    {(props.suggestions?.length ?? 0) > 0 && <Flex.Column gap={4} align='start'>
                        {props.suggestions!.map(suggestion => <ActionButton key={suggestion} className={styles.suggestion} iconProps={{ iconName: 'Lightbulb' }} text={suggestion} onClick={() => send(suggestion)} />)}
                    </Flex.Column>}
                </>}
                {turns.map(renderTurn)}
                {pending && renderPending(pending)}
                {showsFixOffer && <MessageBar messageBarType={MessageBarType.warning} isMultiline actions={<MessageBarButton onClick={() => send('The preview fails. Fix it.')}>Fix it</MessageBarButton>}>
                    The preview fails: {props.previewError}
                </MessageBar>}
            </Flex.Column>
        </Card.Body>
        {renderKnowledge()}
        <Card.Ui.Footer>
            <Flex.Column gap={8} className={styles.composer}>
                <TextField
                    multiline
                    autoAdjustHeight
                    rows={3}
                    resizable={false}
                    value={draft}
                    placeholder='Describe what you want, or paste an AI reply'
                    onChange={(_event, value) => setDraft(value ?? '')}
                    onPaste={onComposerPaste}
                    onKeyDown={onKeyDown} />
                <Flex.Row align='center' justify='space-between' gap={8}>
                    <Flex.Shrink><Text variant='small'>Enter sends, Shift+Enter adds a line</Text></Flex.Shrink>
                    <PrimaryButton iconProps={{ iconName: 'Copy' }} text='Get prompt' disabled={!draft.trim()} onClick={() => send(draft)} />
                </Flex.Row>
            </Flex.Column>
        </Card.Ui.Footer>
    </Card.Root>
}
