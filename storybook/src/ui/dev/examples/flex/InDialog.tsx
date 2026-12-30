import React from 'react'
import { DefaultButton, PrimaryButton, Text } from '@fluentui/react'
import { Dialog, Flex } from '@talxis/frontend'

const RULES = Array.from({ length: 20 }, (_, index) => `${index + 1}. Leave the kitchen the way you would like to find it.`)

const GridExample = () => {
    const [isOpen, setIsOpen] = React.useState(false)

    return <>
        <DefaultButton text='Read the house rules' onClick={() => setIsOpen(true)} />
        <Dialog hidden={!isOpen} onDismiss={() => setIsOpen(false)} dialogContentProps={{ title: 'House rules' }}>
            <Flex.Root height='300px' gap={16}>
                <Flex.Fill overflow='auto'>
                    {RULES.map(rule => <Text key={rule} block>{rule}</Text>)}
                </Flex.Fill>
                <Flex.Row justify='end'><PrimaryButton text='Agree' onClick={() => setIsOpen(false)} /></Flex.Row>
            </Flex.Root>
        </Dialog>
    </>
}
