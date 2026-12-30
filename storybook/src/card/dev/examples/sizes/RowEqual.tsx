import React from 'react'
import { Text } from '@fluentui/react'
import { Card, Flex } from '@talxis/frontend'

const BOX = { outline: '1px dashed grey' }

const GridExample = () => <Flex.Row gap={8} style={BOX}>
    <Flex.Column fill><Card.Root><Card.Body><Text>Short</Text></Card.Body></Card.Root></Flex.Column>
    <Flex.Column fill><Card.Root><Card.Body><Text>A longer text that needs more room than the other one</Text></Card.Body></Card.Root></Flex.Column>
</Flex.Row>
