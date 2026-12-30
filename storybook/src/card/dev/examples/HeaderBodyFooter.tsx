import React from 'react'
import { DefaultButton, Icon, IconButton, PrimaryButton, Text } from '@fluentui/react'
import { Card } from '@talxis/frontend'

const GridExample = () => <Card.Root>
    <Card.Header>
        <Card.Header.Start>
            <Icon iconName='CityNext' />
            <Card.Title>Contoso Ltd.</Card.Title>
        </Card.Header.Start>
        <Card.Header.End>
            <IconButton title='Edit' iconProps={{ iconName: 'Edit' }} />
            <IconButton title='More' iconProps={{ iconName: 'More' }} />
        </Card.Header.End>
    </Card.Header>
    <Card.Body>
        <Text>Contoso Ltd. makes office furniture and sells it through regional dealers.</Text>
    </Card.Body>
    <Card.Footer>
        <Card.Footer.Start>
            <Text variant='small'>Not saved yet</Text>
        </Card.Footer.Start>
        <Card.Footer.End>
            <DefaultButton text='Cancel' />
            <PrimaryButton text='Save' />
        </Card.Footer.End>
    </Card.Footer>
</Card.Root>
