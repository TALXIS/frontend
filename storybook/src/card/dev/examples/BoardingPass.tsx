import React from 'react'
import { Icon, mergeStyles, Text } from '@fluentui/react'
import { Card, Flex, ThemeProvider, useTheme, useThemeBuilder } from '@talxis/frontend'

const BARS = [3, 1, 2, 4, 1, 1, 3, 2, 1, 4, 2, 1, 3, 1, 2, 2, 4, 1, 3, 1, 1, 2, 3, 1, 4, 2]
const BARCODE = `data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 156 40' preserveAspectRatio='none'><rect width='156' height='40' fill='#fff'/>${BARS.map((width, index) => `<rect x='${index * 6}' width='${width}' height='40'/>`).join('')}</svg>`)}`

const CODE_CLASS = mergeStyles({ fontSize: 40, fontWeight: 700, lineHeight: 44 })
const PLANE_CLASS = mergeStyles({ fontSize: 24 })

const Airline = (props: React.HTMLAttributes<HTMLDivElement>) => {
    const theme = useThemeBuilder({ theme: useTheme() }, { tint: { hue: '#005b70', strength: 'solid' } })
    return <ThemeProvider {...props} theme={theme} />
}

const Detail = (props: { label: string; value: string }) => <Flex.Column fill minWidth={64}>
    <Text variant='small'>{props.label}</Text>
    <Text variant='mediumPlus'>{props.value}</Text>
</Flex.Column>

const GridExample = () => {
    const theme = useTheme()
    const tearClass = React.useMemo(() => mergeStyles({ borderTop: `2px dashed ${theme.palette.neutralTertiaryAlt}` }), [theme])

    return <Card.Root>
        <Card.Header components={{ onRender: props => <Airline {...props} /> }}>
            <Card.Header.Start><Icon iconName='Airplane' /><Card.Title>Contoso Air</Card.Title></Card.Header.Start>
            <Card.Header.End><Text>Boarding pass</Text></Card.Header.End>
        </Card.Header>
        <Card.Body>
            <Flex.Column gap={20}>
                <Flex.Row align='center' justify='space-between' gap={12}>
                    <Flex.Column><Text className={CODE_CLASS}>PRG</Text><Text variant='small'>Prague, 9:40</Text></Flex.Column>
                    <Icon iconName='Airplane' className={PLANE_CLASS} />
                    <Flex.Column align='end'><Text className={CODE_CLASS}>LIS</Text><Text variant='small'>Lisbon, 12:15</Text></Flex.Column>
                </Flex.Row>
                <Flex.Row wrap gap={12}>
                    <Detail label='Passenger' value='E. Marek' />
                    <Detail label='Gate' value='C 14' />
                    <Detail label='Seat' value='7 A' />
                    <Detail label='Group' value='2' />
                </Flex.Row>
            </Flex.Column>
        </Card.Body>
        <Flex.Column padding={16} className={tearClass}><Card.Image src={BARCODE} alt='Barcode of the boarding pass' height='56px' /></Flex.Column>
    </Card.Root>
}
