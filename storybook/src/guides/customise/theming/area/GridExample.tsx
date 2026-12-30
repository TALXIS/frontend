import React from 'react'
import { DatasetControl, Flex, Grid, ThemeProvider, useTheme, useThemeBuilder } from '@talxis/frontend'
import { Icon, PrimaryButton, Text } from '@fluentui/react'
import { createShipments, HELD_ID, IN_TRANSIT } from './shipments'

const GridExample = () => {
    const [isSent, setIsSent] = React.useState(false)
    const [provider] = React.useState(createShipments)
    const banner = useThemeBuilder({ theme: useTheme() }, { tint: { hue: isSent ? '#107c10' : '#d13438', strength: 'solid' } })

    const sendPapers = () => {
        provider.getRecordsMap()[HELD_ID].setValue('status', IN_TRANSIT)
        setIsSent(true)
    }

    return <Flex.Column gap={12}>
        <ThemeProvider theme={banner} style={{ padding: '12px 16px', borderRadius: 8 }}>
            <Flex.Row wrap gap={12} align='center' justify='space-between'>
                <Flex.Row gap={10} align='center'>
                    <Icon iconName={isSent ? 'Completed' : 'Blocked2'} style={{ fontSize: 20 }} />
                    <Text>{isSent ? 'SH-2041 has its papers and is on its way again.' : 'SH-2041 is held in Rotterdam: customs need its papers.'}</Text>
                </Flex.Row>
                {!isSent && <PrimaryButton text='Send papers' onClick={sendPapers} />}
            </Flex.Row>
        </ThemeProvider>
        <DatasetControl.Root onLoad={async () => ({ provider })} height='270px'>
            <DatasetControl.Body>
                <Grid.ClientSide enableOptionSetColors />
            </DatasetControl.Body>
        </DatasetControl.Root>
    </Flex.Column>
}
