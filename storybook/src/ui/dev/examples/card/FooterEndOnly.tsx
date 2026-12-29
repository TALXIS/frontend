import React from 'react'
import { PrimaryButton, Text } from '@fluentui/react'
import { Card } from '@talxis/frontend'

const GridExample = () => <Card.Root>
    <Card.Body>
        <Text>The footer has only its end, which stays at the end.</Text>
    </Card.Body>
    <Card.Footer>
        <Card.Footer.End>
            <PrimaryButton text='Done' />
        </Card.Footer.End>
    </Card.Footer>
</Card.Root>
