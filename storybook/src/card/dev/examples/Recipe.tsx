import React from 'react'
import { Checkbox, Pivot, PivotItem, Text } from '@fluentui/react'
import { Card, Field, Flex } from '@talxis/frontend'

const PICTURE = `data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 300'>
    <rect width='800' height='300' fill='#e9c46a'/><circle cx='400' cy='160' r='150' fill='#fdf6e3'/><circle cx='400' cy='160' r='118' fill='#e76f51'/>
    <path d='M310 130q45-50 90 0t90 0M300 170q50-50 100 0t100 0M320 210q40-45 80 0t80 0' fill='none' stroke='#f4d58d' stroke-width='14' stroke-linecap='round'/>
    <circle cx='350' cy='110' r='15' fill='#9b2226'/><circle cx='455' cy='215' r='15' fill='#9b2226'/><path d='M410 90q30-35 45 5-25 20-45-5ZM335 235q-32-22 0-42 25 18 0 42Z' fill='#588157'/>
</svg>`)}`

const INGREDIENTS = ['400 g spaghetti', '800 g ripe tomatoes', '4 cloves of garlic', 'A handful of basil', '6 spoons of olive oil', '80 g parmesan', 'Salt and black pepper']
const STEPS = ['Bring a large pot of salted water to the boil.', 'Fry the garlic slowly in the oil until it smells sweet.', 'Add the tomatoes and let them cook down for 20 minutes.', 'Cook the pasta one minute less than the packet says.', 'Finish the pasta in the sauce, then add basil and parmesan.']

const GridExample = () => {
    const [tab, setTab] = React.useState('ingredients')
    const [ready, setReady] = React.useState<string[]>(['400 g spaghetti'])

    const toggle = (name: string, isReady: boolean) => setReady(isReady ? [...ready, name] : ready.filter(other => other !== name))

    return <Card.Root height='420px'>
        <Card.Image src={PICTURE} alt='A plate of spaghetti with tomatoes and basil' height='130px' />
        <Card.Header>
            <Card.Header.Start><Card.Title>Spaghetti al pomodoro</Card.Title></Card.Header.Start>
            <Card.Header.End><Field.OptionSet label='35 min' color='#ca5010' /></Card.Header.End>
        </Card.Header>
        <Flex.Row padding='0 8px'>
            <Pivot headersOnly selectedKey={tab} onLinkClick={item => setTab(item?.props.itemKey ?? 'ingredients')}>
                <PivotItem itemKey='ingredients' headerText='Ingredients' />
                <PivotItem itemKey='steps' headerText='Steps' />
            </Pivot>
        </Flex.Row>
        <Card.Body>
            <Flex.Column gap={12}>
                {tab === 'ingredients'
                    ? INGREDIENTS.map(name => <Checkbox key={name} label={name} checked={ready.includes(name)} onChange={(_event, isReady) => toggle(name, !!isReady)} />)
                    : STEPS.map((step, index) => <Text key={step}>{`${index + 1}. ${step}`}</Text>)}
            </Flex.Column>
        </Card.Body>
        <Card.Footer>
            <Field.Progress percent={ready.length / INGREDIENTS.length * 100} text={`${ready.length} of ${INGREDIENTS.length} ready`} color='#ca5010' />
        </Card.Footer>
    </Card.Root>
}
