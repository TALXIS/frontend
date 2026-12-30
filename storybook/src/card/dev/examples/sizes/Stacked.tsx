import React from 'react'
import { Text } from '@fluentui/react'
import { Card, Flex } from '@talxis/frontend'

const BOX = { outline: '1px dashed grey' }

const GridExample = () => <Flex.Root height='260px' gap={8} style={BOX}>
    <Card.Root><Card.Body><Text>Grows with its children</Text></Card.Body></Card.Root>
    <Card.Root height='100%'><Card.Body><Text>Takes what the other two leave</Text></Card.Body></Card.Root>
    <Card.Root><Card.Body><Text>Grows with its children</Text></Card.Body></Card.Root>
</Flex.Root>
