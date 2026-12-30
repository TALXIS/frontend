import React from 'react'
import { DefaultButton, PersonaCoin, PersonaPresence, PersonaSize, PrimaryButton, Text } from '@fluentui/react'
import { Card, Field, Flex, ThemeProvider, useTheme, useThemeBuilder } from '@talxis/frontend'

const TintedHeader = (props: React.HTMLAttributes<HTMLDivElement>) => {
    const theme = useThemeBuilder({ theme: useTheme() }, { tint: { hue: '#5c2e91', strength: 'solid' } })
    return <ThemeProvider {...props} theme={theme} />
}

const GridExample = () => <Card.Root>
    <Card.Header components={{ onRender: props => <TintedHeader {...props} /> }}>
        <Card.Header.Start><Card.Title>Design team</Card.Title></Card.Header.Start>
        <Card.Header.End><Text variant='small'>Joined in 2019</Text></Card.Header.End>
    </Card.Header>
    <Card.Body>
        <Flex.Column gap={20}>
            <Flex.Column align='center' gap={4}>
                <PersonaCoin text='Amara Okafor' size={PersonaSize.size100} presence={PersonaPresence.online} initialsColor='#5c2e91' />
                <Text variant='xLarge'>Amara Okafor</Text>
                <Text>Leads product design in Prague</Text>
            </Flex.Column>
            <Field.List>
                <Field.Value label='Email' iconName='Mail'>amara@contoso.example</Field.Value>
                <Field.Value label='Works from' iconName='POI'>Prague, Tuesday to Thursday</Field.Value>
                <Field.Value label='Speaks' iconName='LocaleLanguage'>English, Igbo, Czech</Field.Value>
            </Field.List>
        </Flex.Column>
    </Card.Body>
    <Card.Footer>
        <Card.Footer.End>
            <DefaultButton text='Call' iconProps={{ iconName: 'Phone' }} />
            <PrimaryButton text='Message' iconProps={{ iconName: 'Chat' }} />
        </Card.Footer.End>
    </Card.Footer>
</Card.Root>
