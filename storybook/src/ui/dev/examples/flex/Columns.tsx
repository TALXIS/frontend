import React from 'react'
import { Text } from '@fluentui/react'
import { Card, Flex } from '@talxis/frontend'

const GridExample = () => <Flex.Row wrap gap={16}>
    <Flex.Fill grow={1} minWidth={160}>
        <Card.Root><Card.Body><Text>New colleagues, a third of the width</Text></Card.Body></Card.Root>
    </Flex.Fill>
    <Flex.Fill grow={2} minWidth={260}>
        <Card.Root><Card.Body><Text>What is left to prepare, two thirds of the width</Text></Card.Body></Card.Root>
    </Flex.Fill>
</Flex.Row>
