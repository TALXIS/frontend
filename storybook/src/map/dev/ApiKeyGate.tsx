import React from 'react'
import { DefaultButton, TextField } from '@fluentui/react'

/** Draws its children with an API key typed in and kept nowhere. */
export const ApiKeyGate = (props: { label: string; children: (apiKey: string) => React.ReactNode }) => {
    const [text, setText] = React.useState('')
    const [apiKey, setApiKey] = React.useState<string>()
    return <>
        <div style={{ display: 'flex', alignItems: 'end', gap: 8, padding: '18px 18px 0' }}>
            <TextField label={props.label} value={text} onChange={(_, value) => setText(value ?? '')} />
            <DefaultButton text='Draw' disabled={!text} onClick={() => setApiKey(text.trim())} />
        </div>
        {apiKey && props.children(apiKey)}
    </>
}
