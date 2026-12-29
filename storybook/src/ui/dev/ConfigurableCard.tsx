import React from 'react'
import { DefaultButton, Icon, IconButton, PrimaryButton, Text } from '@fluentui/react'
import { Card, Field, ThemeProvider, useTheme, useThemeBuilder } from '@talxis/frontend'

export interface IConfigurableCardProps {
    header: boolean
    title: string
    /** Keeps the title on one line. */
    nowrap: boolean
    titleIcon: boolean
    /** A coloured tag at the header's end. */
    status: boolean
    /** How many icon buttons are at the header's end. */
    headerButtons: number
    /** Draws the header in a theme of its own. */
    headerTint: 'none' | 'blue' | 'green' | 'red'
    body: 'none' | 'text' | 'long text' | 'fields'
    footer: boolean
    /** The text at the footer's start; none when empty. */
    footerText: string
    /** How many buttons are at the footer's end. */
    footerButtons: number
    /** A CSS width for the card, such as `'100%'` or `'320px'`. */
    width: string
}

const TINTS = { blue: '#0078d4', green: '#2f9b70', red: '#d13438' }

const HEADER_ICONS = ['Edit', 'Share', 'More']

const TEXT = 'Contoso Ltd. makes office furniture and sells it through regional dealers.'

const TintedHeader = (props: React.HTMLAttributes<HTMLDivElement> & { hue: string }) => {
    const { hue, ...headerProps } = props
    const theme = useThemeBuilder({ theme: useTheme() }, { tint: { hue, strength: 'solid' } })
    return <ThemeProvider {...headerProps} theme={theme} />
}

const CardFields = () => <Field.List>
    <Field.Value label='City' iconName='CityNext'>Prague</Field.Value>
    <Field.Value label='Contact' iconName='Contact'>Jana Nováková</Field.Value>
    <Field.Value label='Status'><Field.OptionSet label='Active' color='#107c10' /></Field.Value>
    <Field.Value label='Note'>Deliveries only before noon.</Field.Value>
</Field.List>

/** A card with every piece switched on or off, to check the look of each combination. */
export const ConfigurableCard = (props: IConfigurableCardProps) => {
    const { headerTint, body, footerText } = props
    const hue = headerTint === 'none' ? undefined : TINTS[headerTint]
    const footerButtons = ['Save', 'Cancel', 'Delete'].slice(0, props.footerButtons)

    return <div style={{ width: props.width, maxWidth: '100%' }}>
        <Card.Root>
            {props.header && <Card.Header components={hue ? { onRender: headerProps => <TintedHeader {...headerProps} hue={hue} /> } : undefined}>
                <Card.Header.Start>
                    {props.titleIcon && <Icon iconName='CityNext' />}
                    <Card.Title nowrap={props.nowrap}>{props.title}</Card.Title>
                </Card.Header.Start>
                {(props.status || props.headerButtons > 0) && <Card.Header.End>
                    {props.status && <Field.OptionSet label='Active' color='#107c10' />}
                    {HEADER_ICONS.slice(0, props.headerButtons).map(iconName => <IconButton key={iconName} title={iconName} iconProps={{ iconName }} />)}
                </Card.Header.End>}
            </Card.Header>}
            {body !== 'none' && <Card.Body>
                {body === 'fields' ? <CardFields /> : <Text>{body === 'text' ? TEXT : Array(8).fill(TEXT).join(' ')}</Text>}
            </Card.Body>}
            {props.footer && <Card.Footer>
                {footerText && <Card.Footer.Start><Text variant='small'>{footerText}</Text></Card.Footer.Start>}
                {footerButtons.length > 0 && <Card.Footer.End>
                    {footerButtons.map(text => text === 'Save' ? <PrimaryButton key={text} text={text} /> : <DefaultButton key={text} text={text} />)}
                </Card.Footer.End>}
            </Card.Footer>}
        </Card.Root>
    </div>
}
