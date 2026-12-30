import React from 'react'
import { Checkbox, Facepile, PersonaSize, Text } from '@fluentui/react'
import { Card, Field, Flex } from '@talxis/frontend'

const TASKS = ['Paint the walls', 'Hang the lamps', 'Bring in the sofas', 'Test the coffee machine', 'Invite the neighbours']
const PEOPLE = [{ personaName: 'Petra Novak' }, { personaName: 'Jonas Weber' }, { personaName: 'Amara Okafor' }, { personaName: 'Li Wen' }, { personaName: 'Marek Vlk' }]

const GridExample = () => {
    const [done, setDone] = React.useState([TASKS[0], TASKS[1]])
    const percent = Math.round(done.length / TASKS.length * 100)
    const isFinished = done.length === TASKS.length

    const toggle = (task: string, isDone: boolean) => setDone(isDone ? [...done, task] : done.filter(other => other !== task))

    return <Card.Root>
        <Card.Header>
            <Card.Header.Start><Card.Title>Open the new showroom</Card.Title></Card.Header.Start>
            <Card.Header.End><Field.OptionSet label={isFinished ? 'Finished' : 'On track'} color={isFinished ? '#0078d4' : '#107c10'} /></Card.Header.End>
        </Card.Header>
        <Card.Body>
            <Flex.Column gap={16}>
                <Field.Progress percent={percent} text={`${percent}%`} color={isFinished ? '#0078d4' : '#107c10'} />
                <Flex.Column gap={10}>
                    {TASKS.map(task => <Checkbox key={task} label={task} checked={done.includes(task)} onChange={(_event, isDone) => toggle(task, !!isDone)} />)}
                </Flex.Column>
            </Flex.Column>
        </Card.Body>
        <Card.Footer>
            <Card.Footer.Start><Facepile personas={PEOPLE} maxDisplayablePersonas={3} personaSize={PersonaSize.size32} overflowButtonProps={{ ariaLabel: 'More people' }} /></Card.Footer.Start>
            <Card.Footer.End><Text variant='small'>Due on Friday</Text></Card.Footer.End>
        </Card.Footer>
    </Card.Root>
}
