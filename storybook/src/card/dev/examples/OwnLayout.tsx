import React from 'react'
import { Text } from '@fluentui/react'
import { Card } from '@talxis/frontend'

const GridExample = () => <Card.Root>
    <Card.Ui.Header>
        <Card.Ui.Title>Contoso Ltd.</Card.Ui.Title>
        <Text variant='small' block>Customer since 2019</Text>
    </Card.Ui.Header>
    <Card.Body>
        <Text>Contoso Ltd. makes office furniture and sells it through regional dealers.</Text>
    </Card.Body>
    <Card.Ui.Footer>
        <Text variant='small'>Last changed yesterday</Text>
    </Card.Ui.Footer>
</Card.Root>
