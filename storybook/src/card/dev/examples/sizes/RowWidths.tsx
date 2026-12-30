import React from 'react'
import { Text } from '@fluentui/react'
import { Card, Flex } from '@talxis/frontend'

const BOX = { outline: '1px dashed grey' }

const GridExample = () => <Flex.Row gap={8} style={BOX}>
    <Card.Root width='140px'><Card.Body><Text>Always 140 px</Text></Card.Body></Card.Root>
    <Card.Root width='50%'><Card.Body><Text>Half of the row, or less when there is no room</Text></Card.Body></Card.Root>
</Flex.Row>
