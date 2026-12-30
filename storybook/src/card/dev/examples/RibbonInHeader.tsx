import React from 'react'
import { Text } from '@fluentui/react'
import { Card, FitRow, IRibbonCommand, Ribbon } from '@talxis/frontend'

const GridExample = () => {
    const [lastCommand, setLastCommand] = React.useState('None yet')

    const loadCommands = (): IRibbonCommand[] => [
        { id: 'edit', label: 'Edit', icon: { name: 'Edit' }, onExecute: () => setLastCommand('Edit') },
        { id: 'share', label: 'Share', icon: { name: 'Share' }, onExecute: () => setLastCommand('Share') },
        { id: 'download', label: 'Download', icon: { name: 'Download' }, onExecute: () => setLastCommand('Download') },
        { id: 'delete', label: 'Delete', icon: { name: 'Delete' }, onExecute: () => setLastCommand('Delete') },
    ]

    return <Card.Root>
        <Card.Header>
            <Card.Header.Start>
                <Card.Title>Contoso Ltd.</Card.Title>
            </Card.Header.Start>
            <Card.Header.End>
                <FitRow.Item fill minWidth={44}>
                    <Ribbon.Root onLoad={loadCommands} />
                </FitRow.Item>
            </Card.Header.End>
        </Card.Header>
        <Card.Body>
            <Text>Last command: {lastCommand}</Text>
        </Card.Body>
    </Card.Root>
}
