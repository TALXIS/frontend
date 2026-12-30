import React from 'react'
import { Icon, IconButton, PrimaryButton, Text } from '@fluentui/react'
import { Card, Field, Flex } from '@talxis/frontend'

const PICTURE = `data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 400'>
    <defs><linearGradient id='sky' x2='0' y2='1'><stop stop-color='#2b3a67'/><stop offset='.55' stop-color='#e07a5f'/><stop offset='1' stop-color='#f2cc8f'/></linearGradient></defs>
    <rect width='800' height='400' fill='url(#sky)'/><circle cx='590' cy='210' r='46' fill='#fff1d0'/>
    <path d='M0 290 150 130 270 250 400 110 560 270 680 180 800 280V400H0Z' fill='#4a4e78'/><path d='M400 110 352 162l30-8 18 16 24-20 32 14Z' fill='#f4f1de'/>
    <path d='M0 330Q200 260 420 322T800 300V400H0Z' fill='#2d3250'/>
    <path d='M150 345v-60l55-42 55 42v60Z' fill='#1b1e33'/><path d='M138 290 205 236l67 54' fill='none' stroke='#f2cc8f' stroke-width='6'/><rect x='190' y='292' width='30' height='26' fill='#ffd166'/>
    <path d='M320 350l26-80 26 80ZM372 356l20-62 20 62ZM620 350l28-88 28 88Z' fill='#1b1e33'/>
</svg>`)}`

const GridExample = () => {
    const [isSaved, setIsSaved] = React.useState(false)

    return <Card.Root>
        <Card.Image src={PICTURE} alt='A cabin with its lights on, below the mountains at sunset' height='200px' />
        <Card.Header>
            <Card.Header.Start><Card.Title>Cabin under Eagle Ridge</Card.Title></Card.Header.Start>
            <Card.Header.End>
                <IconButton iconProps={{ iconName: isSaved ? 'HeartFill' : 'Heart' }} title={isSaved ? 'Remove from saved' : 'Save'} checked={isSaved} onClick={() => setIsSaved(!isSaved)} />
            </Card.Header.End>
        </Card.Header>
        <Card.Body>
            <Flex.Column gap={12}>
                <Text>A wooden cabin for six, two hours from the city. Firewood is included, the road is not always.</Text>
                <Flex.Row wrap gap={8}>
                    <Field.OptionSet label='Fireplace' color='#ca5010' />
                    <Field.OptionSet label='Sauna' color='#8764b8' />
                    <Field.OptionSet label='Dogs welcome' color='#107c10' />
                </Flex.Row>
            </Flex.Column>
        </Card.Body>
        <Card.Footer>
            <Card.Footer.Start>
                <Flex.Row align='center' gap={6}><Icon iconName='FavoriteStarFill' /><Text>4.9, from €128 a night</Text></Flex.Row>
            </Card.Footer.Start>
            <Card.Footer.End><PrimaryButton text='Book' /></Card.Footer.End>
        </Card.Footer>
    </Card.Root>
}
