import React from 'react'
import { Icon, mergeStyles, Text } from '@fluentui/react'
import { Card, Flex, ThemeProvider, useThemeBuilder } from '@talxis/frontend'

const NIGHT = { colors: { primary: '#8ecae6', background: '#14213d', text: '#edf6f9' } }

const DAYS = [
    { name: 'Mon', iconName: 'Sunny', high: 14, low: 5 },
    { name: 'Tue', iconName: 'PartlyCloudyDay', high: 12, low: 4 },
    { name: 'Wed', iconName: 'Rain', high: 8, low: 3 },
    { name: 'Thu', iconName: 'Snow', high: 2, low: -4 },
    { name: 'Fri', iconName: 'Sunny', high: 4, low: -2 },
]

const TEMPERATURE_CLASS = mergeStyles({ fontSize: 64, fontWeight: 200, lineHeight: 64 })
const ICON_CLASS = mergeStyles({ fontSize: 56 })
const SMALL_ICON_CLASS = mergeStyles({ fontSize: 20 })

const GridExample = () => {
    const theme = useThemeBuilder(NIGHT)

    return <ThemeProvider theme={theme}>
        <Card.Root>
            <Card.Header>
                <Card.Header.Start><Card.Title>Brno</Card.Title></Card.Header.Start>
                <Card.Header.End><Text variant='small'>Now</Text></Card.Header.End>
            </Card.Header>
            <Card.Body>
                <Flex.Row align='center' justify='space-between' gap={16}>
                    <Flex.Column gap={4}>
                        <Text className={TEMPERATURE_CLASS}>11°</Text>
                        <Text>Clear, a light wind from the west</Text>
                    </Flex.Column>
                    <Icon iconName='PartlyCloudyNight' className={ICON_CLASS} />
                </Flex.Row>
            </Card.Body>
            <Card.Footer>
                <Flex.Row>
                    {DAYS.map(day => <Flex.Column key={day.name} fill align='center' gap={6}>
                        <Text variant='small'>{day.name}</Text>
                        <Icon iconName={day.iconName} className={SMALL_ICON_CLASS} />
                        <Text>{day.high}°</Text>
                        <Text variant='small'>{day.low}°</Text>
                    </Flex.Column>)}
                </Flex.Row>
            </Card.Footer>
        </Card.Root>
    </ThemeProvider>
}
