import React from 'react'
import { ChoiceGroup, ITheme, Text } from '@fluentui/react'
import { App, createIsolatedComponent, DatasetControl, Flex, getFlexStyles, Grid, useAppTheme } from '@talxis/frontend'
import { loadDealsOf } from './deals'
import { FRAME_SCRIPTS } from './frameScripts'
import { getPortal, signIn } from './portal'

const USERS = [{ key: 'Anna Novak', text: 'Anna Novak' }, { key: 'Ben Carter', text: 'Ben Carter' }]

//window is the frame's own window here
const MyDeals = () => {
    const user = getPortal(window)?.user ?? 'Nobody'
    return <DatasetControl.Root onLoad={() => loadDealsOf(user)}>
        <DatasetControl.Header>
            <DatasetControl.Header.Start>
                <Text variant='mediumPlus'>{`Signed in as ${user}`}</Text>
            </DatasetControl.Header.Start>
        </DatasetControl.Header>
        <DatasetControl.Body>
            <Grid.ClientSide />
        </DatasetControl.Body>
    </DatasetControl.Root>
}

const FramedMyDeals = (props: { theme: ITheme }) => <App height='auto' appTheme={props.theme}><MyDeals /></App>

const IsolatedMyDeals = createIsolatedComponent<{ theme: ITheme }>('my-deals', FramedMyDeals, {
    scripts: FRAME_SCRIPTS,
    prepareWindow: frameWindow => Object.assign(frameWindow, { portal: getPortal(window) }),
})

const GridExample = () => {
    const theme = useAppTheme()
    const [user, setUser] = React.useState(() => signIn('Anna Novak'))

    return <Flex.Column gap={12}>
        <ChoiceGroup label='Signed in to the portal as' options={USERS} selectedKey={user} onChange={(_, option) => setUser(signIn(option!.key))} styles={{ flexContainer: getFlexStyles({ direction: 'row', gap: 16 }) }} />
        {/* prepareWindow runs once per frame */}
        <IsolatedMyDeals key={user} theme={theme} frame={{ title: 'My deals in an isolated frame' }} />
    </Flex.Column>
}
