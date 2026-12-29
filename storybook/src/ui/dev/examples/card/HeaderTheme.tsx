import React from 'react'
import { Icon, IconButton, Text } from '@fluentui/react'
import { Card, ThemeProvider, useTheme, useThemeBuilder } from '@talxis/frontend'

const TintedHeader = (props: React.HTMLAttributes<HTMLDivElement>) => {
    const theme = useThemeBuilder({ theme: useTheme() }, { tint: { hue: '#2f9b70', strength: 'solid' } })
    return <ThemeProvider {...props} theme={theme} />
}

const GridExample = () => <Card.Root>
    <Card.Header components={{ onRender: props => <TintedHeader {...props} /> }}>
        <Card.Header.Start>
            <Icon iconName='Color' />
            <Card.Title>Contoso Ltd.</Card.Title>
        </Card.Header.Start>
        <Card.Header.End>
            <IconButton title='More' iconProps={{ iconName: 'More' }} />
        </Card.Header.End>
    </Card.Header>
    <Card.Body>
        <Text>The title, icon and button take the header's theme.</Text>
    </Card.Body>
</Card.Root>
