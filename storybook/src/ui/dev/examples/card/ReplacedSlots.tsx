import React from 'react'
import { Text } from '@fluentui/react'
import { Card } from '@talxis/frontend'

const GridExample = () => <Card.Root components={{ onRender: props => <div {...props} style={{ borderLeft: '4px solid #0078d4' }} /> }}>
    <Card.Header>
        <Card.Header.Start>
            <Card.Title components={{ onRender: props => <span {...props}>★ {props.children}</span> }}>Contoso Ltd.</Card.Title>
        </Card.Header.Start>
    </Card.Header>
    <Card.Body>
        <Text>Every piece draws through its onRender slot.</Text>
    </Card.Body>
</Card.Root>
