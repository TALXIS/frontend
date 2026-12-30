import React from 'react'
import { IconButton, Text } from '@fluentui/react'
import { Card } from '@talxis/frontend'

const GridExample = () => <Card.Root>
    <Card.Header>
        <Card.Header.Start>
            <Card.Title>Contoso Office Furniture and Interior Design for Central and Eastern Europe, Prague Branch</Card.Title>
        </Card.Header.Start>
        <Card.Header.End>
            <IconButton title='More' iconProps={{ iconName: 'More' }} />
        </Card.Header.End>
    </Card.Header>
    <Card.Body>
        <Text>The title wraps onto the next line by default.</Text>
    </Card.Body>
</Card.Root>
