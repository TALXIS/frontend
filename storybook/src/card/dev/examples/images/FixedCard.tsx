import React from 'react'
import { Text } from '@fluentui/react'
import { Card, Flex } from '@talxis/frontend'

const PICTURE = `data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 450'>
    <rect width='800' height='450' fill='#9fd3e8'/><circle cx='640' cy='110' r='50' fill='#ffd166'/>
    <path d='M0 330 220 140 400 320 560 200 800 350V450H0Z' fill='#4f7f6a'/><rect y='390' width='800' height='60' fill='#2f5d4a'/>
</svg>`)}`

const GridExample = () => <Card.Root height='260px'>
    <Card.Header><Card.Title>Mountain cabin</Card.Title></Card.Header>
    <Card.Body>
        <Flex.Column gap={12}>
            <Card.Image src={PICTURE} alt='Mountains under the sun' />
            <Text>Sleeps six, two hours from the city.</Text>
        </Flex.Column>
    </Card.Body>
</Card.Root>
