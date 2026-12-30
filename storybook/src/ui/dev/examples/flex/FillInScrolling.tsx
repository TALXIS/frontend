import React from 'react'
import { Slider, Text } from '@fluentui/react'
import { Flex } from '@talxis/frontend'

const GridExample = () => {
    const [count, setCount] = React.useState(2)

    return <>
        <Slider label='Paragraphs' min={1} max={12} value={count} onChange={setCount} />
        <Flex.Root height='260px' overflow='auto'>
            <Flex.Fill padding={16}>
                {Array.from({ length: count }, (_, index) => <Text key={index} block>Paragraph {index + 1} of the letter.</Text>)}
            </Flex.Fill>
            <Flex.Row padding={16}><Text variant='small'>At the bottom of the box, or after the last paragraph</Text></Flex.Row>
        </Flex.Root>
    </>
}
