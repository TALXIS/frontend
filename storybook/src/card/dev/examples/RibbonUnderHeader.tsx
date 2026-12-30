import React from 'react'
import { Text } from '@fluentui/react'
import { Card, Field, IRibbonCommand, Ribbon } from '@talxis/frontend'

const GridExample = () => {
    const [lastCommand, setLastCommand] = React.useState('None yet')

    const loadCommands = (): IRibbonCommand[] => [
        { id: 'edit', label: 'Edit', icon: { name: 'Edit' }, onExecute: () => setLastCommand('Edit') },
        { id: 'share', label: 'Share', icon: { name: 'Share' }, commands: [
            { id: 'email', label: 'By email', icon: { name: 'Mail' }, onExecute: () => setLastCommand('By email') },
            { id: 'link', label: 'Copy a link', icon: { name: 'Link' }, onExecute: () => setLastCommand('Copy a link') },
        ] },
        { id: 'download', label: 'Download', icon: { name: 'Download' }, onExecute: () => setLastCommand('Download') },
        { id: 'delete', label: 'Delete', icon: { name: 'Delete' }, onExecute: () => setLastCommand('Delete') },
    ]

    return <Card.Root>
        <Card.Header>
            <Card.Header.Start>
                <Card.Title>Contoso Ltd.</Card.Title>
            </Card.Header.Start>
            <Card.Header.End>
                <Field.OptionSet label='Active' color='#107c10' />
            </Card.Header.End>
        </Card.Header>
        <Ribbon.Root onLoad={loadCommands} />
        <Card.Body>
            <Text>Last command: {lastCommand}</Text>
        </Card.Body>
    </Card.Root>
}
