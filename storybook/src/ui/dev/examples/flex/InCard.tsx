import React from 'react'
import { Text, TextField } from '@fluentui/react'
import { Card, Flex } from '@talxis/frontend'

const COMMENTS = ['The chairs arrived.', 'Two are missing a leg.', 'I called the supplier.', 'They will send new ones on Monday.', 'Great, thank you!', 'Do we keep the broken ones?', 'No, the driver takes them back.']

const GridExample = () => <Card.Root>
    <Card.Header><Card.Title>Comments</Card.Title></Card.Header>
    <Card.Body>
        <Flex.Root height='200px' gap={12}>
            <Flex.Column fill gap={8} overflow='auto'>
                {COMMENTS.map(comment => <Text key={comment}>{comment}</Text>)}
            </Flex.Column>
            <TextField placeholder='Write a comment' />
        </Flex.Root>
    </Card.Body>
</Card.Root>
