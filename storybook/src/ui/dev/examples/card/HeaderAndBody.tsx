import React from 'react'
import { Text } from '@fluentui/react'
import { Card } from '@talxis/frontend'

const GridExample = () => <Card.Root>
    <Card.Header>
        <Card.Header.Start>
            <Card.Title>Contoso Ltd.</Card.Title>
        </Card.Header.Start>
    </Card.Header>
    <Card.Body>
        <Text>Only the pieces given are drawn.</Text>
    </Card.Body>
</Card.Root>
