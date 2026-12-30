import React from 'react'
import { Text } from '@fluentui/react'
import { Card, Flex } from '@talxis/frontend'

const BOX = { outline: '1px dashed grey' }

const GridExample = () => <Flex.Row gap={8} style={BOX}>
    <Flex.Root width='140px'><Card.Root><Card.Body><Text>Always 140 px</Text></Card.Body></Card.Root></Flex.Root>
    <Flex.Root width='50%'><Card.Root><Card.Body><Text>Half of the row, or less when there is no room</Text></Card.Body></Card.Root></Flex.Root>
</Flex.Row>
