import React from 'react'
import { DefaultButton, Text } from '@fluentui/react'
import { Card, useCompact } from '@talxis/frontend'

const Command = (props: { icon: string; text: string }) => {
    const isCompact = useCompact()
    return <DefaultButton iconProps={{ iconName: props.icon }} text={isCompact ? undefined : props.text} title={props.text} styles={isCompact ? { root: { minWidth: 32, padding: 0 } } : undefined} />
}

const GridExample = () => <Card.Root>
    <Card.Header>
        <Card.Header.Start>
            <Card.Title>Contoso Ltd.</Card.Title>
        </Card.Header.Start>
        <Card.Header.End>
            <Command icon='Edit' text='Edit' />
            <Command icon='Share' text='Share' />
            <Command icon='Delete' text='Delete' />
        </Card.Header.End>
    </Card.Header>
    <Card.Body>
        <Text>Contoso Ltd. makes office furniture and sells it through regional dealers.</Text>
    </Card.Body>
</Card.Root>
