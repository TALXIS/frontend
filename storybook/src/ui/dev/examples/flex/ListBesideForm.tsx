import React from 'react'
import { DefaultButton, Text, TextField } from '@fluentui/react'
import { Flex } from '@talxis/frontend'

const PEOPLE = Array.from({ length: 20 }, (_, index) => `Person ${index + 1}`)

const GridExample = () => {
    const [selected, setSelected] = React.useState(PEOPLE[0])

    return <Flex.Root direction='row' height='340px' gap={16}>
        <Flex.Column fill gap={4} overflow='auto'>
            {PEOPLE.map(person => <DefaultButton key={person} text={person} checked={person === selected} onClick={() => setSelected(person)} />)}
        </Flex.Column>
        <Flex.Fill grow={2} overflow='auto'>
            <Text variant='large'>{selected}</Text>
            {['Email', 'Phone', 'City', 'Team', 'Manager'].map(field => <TextField key={selected + field} label={field} />)}
        </Flex.Fill>
    </Flex.Root>
}
