import React from 'react'
import { DefaultButton, PrimaryButton, Text, TextField } from '@fluentui/react'
import { Flex } from '@talxis/frontend'

const FIELDS = ['Customer', 'Contact', 'Street', 'City', 'Country', 'Phone', 'Delivery date', 'Note']

const GridExample = () => <Flex.Root height='360px'>
    <Flex.Row padding={16}><Text variant='xLarge'>New order</Text></Flex.Row>
    <Flex.Fill overflow='auto' padding={16}>
        {FIELDS.map(field => <TextField key={field} label={field} />)}
    </Flex.Fill>
    <Flex.Row padding={16} gap={8} justify='end'>
        <DefaultButton text='Cancel' />
        <PrimaryButton text='Save' />
    </Flex.Row>
</Flex.Root>
