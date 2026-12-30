import React from 'react'
import { ITheme, Text, Toggle } from '@fluentui/react'
import { App, createIsolatedComponent, DatasetControl, Flex, Grid, useAppTheme } from '@talxis/frontend'
import { loadDeals } from './deals'
import { FRAME_SCRIPTS } from './frameScripts'
import { PORTAL_CSS } from './portalCss'

const Deals = () => <DatasetControl.Root onLoad={loadDeals}>
    <DatasetControl.Header>
        <DatasetControl.Header.End>
            <DatasetControl.QuickFind />
        </DatasetControl.Header.End>
    </DatasetControl.Header>
    <DatasetControl.Body>
        <Grid.ClientSide enableOptionSetColors />
    </DatasetControl.Body>
</DatasetControl.Root>

const FramedDeals = (props: { theme: ITheme }) => <App height='auto' appTheme={props.theme}><Deals /></App>

const IsolatedDeals = createIsolatedComponent<{ theme: ITheme }>('portal-deals', FramedDeals, { scripts: FRAME_SCRIPTS })

const GridExample = () => {
    const theme = useAppTheme()
    const [isPortalCssOn, setIsPortalCssOn] = React.useState(true)

    return <Flex.Column gap={12}>
        <Toggle label='Old portal CSS' inlineLabel checked={isPortalCssOn} onChange={(_, checked) => setIsPortalCssOn(!!checked)} />
        <div className='old-portal'>
            {isPortalCssOn && <style>{PORTAL_CSS}</style>}
            <Flex.Row wrap gap={16}>
                <Flex.Fill minWidth={320}>
                    <Text variant='mediumPlus' block>On the page</Text>
                    <Deals />
                </Flex.Fill>
                <Flex.Fill minWidth={320}>
                    <Text variant='mediumPlus' block>In an isolated frame</Text>
                    <IsolatedDeals theme={theme} frame={{ title: 'Deals in an isolated frame' }} />
                </Flex.Fill>
            </Flex.Row>
        </div>
    </Flex.Column>
}
