import React from 'react'
import { IconButton, mergeStyleSets, PersonaCoin, PersonaSize, Text, TextField } from '@fluentui/react'
import { Card, Flex, getTextColorForBackground, useTheme, type ITheme } from '@talxis/frontend'

interface IMessage {
    text: string
    isMine?: boolean
}

const MESSAGES: IMessage[] = [
    { text: 'Hi! The oak table arrived this morning.' },
    { text: 'That was fast. Is it in one piece?', isMine: true },
    { text: 'The table is. One of the chairs has a scratch on the back.' },
    { text: 'Can you send me a photo?', isMine: true },
    { text: 'Just did. It is small, but the customer will notice.' },
    { text: 'We will send a new one tomorrow. Keep the scratched chair for the showroom.', isMine: true },
]

const getStyles = (theme: ITheme) => mergeStyleSets({
    bubble: { maxWidth: '80%', padding: '8px 12px', borderRadius: '12px 12px 12px 2px', backgroundColor: theme.palette.neutralLighter },
    mine: { borderRadius: '12px 12px 2px 12px', backgroundColor: theme.palette.themePrimary, color: getTextColorForBackground(theme.palette.themePrimary) },
})

const GridExample = () => {
    const [messages, setMessages] = React.useState(MESSAGES)
    const [draft, setDraft] = React.useState('')
    const bodyRef = React.useRef<HTMLDivElement>(null)
    const theme = useTheme()
    const styles = React.useMemo(() => getStyles(theme), [theme])

    React.useEffect(() => {
        if (bodyRef.current) {
            bodyRef.current.scrollTop = bodyRef.current.scrollHeight
        }
    }, [messages])

    const send = () => {
        if (draft.trim()) {
            setMessages([...messages, { text: draft.trim(), isMine: true }])
            setDraft('')
        }
    }

    return <Card.Root height='380px'>
        <Card.Header>
            <Card.Header.Start>
                <PersonaCoin text='Jonas Weber' size={PersonaSize.size32} />
                <Card.Title nowrap>Jonas Weber</Card.Title>
            </Card.Header.Start>
            <Card.Header.End><IconButton iconProps={{ iconName: 'Phone' }} title='Call' /></Card.Header.End>
        </Card.Header>
        <Card.Body components={{ onRender: props => <div {...props} ref={bodyRef} /> }}>
            <Flex.Column gap={8}>
                {messages.map((message, index) => <Flex.Row key={index} justify={message.isMine ? 'end' : 'start'}>
                    <div className={message.isMine ? `${styles.bubble} ${styles.mine}` : styles.bubble}>{message.text}</div>
                </Flex.Row>)}
            </Flex.Column>
        </Card.Body>
        <Card.Footer>
            <Flex.Row gap={8}>
                <Flex.Fill>
                    <TextField ariaLabel='Message' placeholder='Write a message' value={draft} onChange={(_event, value) => setDraft(value ?? '')} onKeyDown={event => { if (event.key === 'Enter') send() }} />
                </Flex.Fill>
                <IconButton iconProps={{ iconName: 'Send' }} title='Send' disabled={!draft.trim()} onClick={send} />
            </Flex.Row>
        </Card.Footer>
    </Card.Root>
}
