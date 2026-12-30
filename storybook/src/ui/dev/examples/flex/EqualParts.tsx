import React from 'react'
import { Text } from '@fluentui/react'
import { Card, Flex } from '@talxis/frontend'

const LANES = [
    { name: 'To do', tasks: ['Order the paint', 'Call the electrician about the lights in the hall', 'Book the van', 'Buy brushes', 'Measure the windows'] },
    { name: 'Doing', tasks: ['Walls'] },
    { name: 'Done', tasks: ['Floor plan', 'Budget'] },
]

const GridExample = () => <Flex.Root direction='row' height='300px' gap={12}>
    {LANES.map(lane => <Flex.Column key={lane.name} fill gap={8}>
        <Text variant='mediumPlus'>{lane.name}</Text>
        <Flex.Column fill gap={8} padding={2} overflow='auto'>
            {lane.tasks.map(task => <Card.Root key={task}><Card.Body><Text>{task}</Text></Card.Body></Card.Root>)}
        </Flex.Column>
    </Flex.Column>)}
</Flex.Root>
