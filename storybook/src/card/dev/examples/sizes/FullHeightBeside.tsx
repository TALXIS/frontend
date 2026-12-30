import React from 'react'
import { DefaultButton, Slider, Text } from '@fluentui/react'
import { Card, Flex } from '@talxis/frontend'

const BOX = { outline: '1px dashed grey' }

const GridExample = () => {
    const [count, setCount] = React.useState(2)

    return <>
        <Slider label='Paragraphs' min={1} max={12} value={count} onChange={setCount} />
        <Flex.Root height='260px' style={BOX}>
            <Flex.Row padding={8}><Text>A line above the card</Text></Flex.Row>
            <Card.Root height='100%'>
                <Card.Header><Card.Title>Letter</Card.Title></Card.Header>
                <Card.Body>
                    {Array.from({ length: count }, (_, index) => <Text key={index} block>Paragraph {index + 1} of the letter.</Text>)}
                </Card.Body>
                <Card.Footer><Card.Footer.End><DefaultButton text='Reply' /></Card.Footer.End></Card.Footer>
            </Card.Root>
        </Flex.Root>
    </>
}
