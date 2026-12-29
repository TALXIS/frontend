import React from 'react'
import { Stack, Toggle } from '@fluentui/react'
import { ILeafletComponents, Map, useDataProvider, useMapRecord } from '@talxis/frontend'
import { getStatus } from './vans'
import { listenToVans } from './server'
import { VanList } from './VanList'

const loadPins = () => ({ fieldMapping: { latitude: 'lat', longitude: 'lng' } })

const VanPin = (props: React.ComponentProps<typeof Map.Ui.Marker>) => <Map.Ui.Marker {...props} colors={{ background: getStatus(useMapRecord())?.Color }} />

const MARKER: ILeafletComponents['marker'] = { onRender: props => <VanPin {...props} /> }

export const LiveVans = () => {
    const provider = useDataProvider()
    const [isLive, setIsLive] = React.useState(false)

    React.useEffect(() => {
        if (!isLive) {
            return
        }
        return listenToVans(change => {
            const van = provider.getRecordsMap()[change.vanid]
            van.setRawData({ ...van.getRawData(), ...change })
        })
    }, [isLive, provider])

    return <Stack horizontal wrap tokens={{ childrenGap: 24 }}>
        <Stack.Item grow={2} styles={{ root: { flexBasis: 260 } }}>
            <Toggle label='Live from the vans' inlineLabel onText='On' offText='Off' checked={isLive} onChange={(_, checked) => setIsLive(!!checked)} />
            <VanList />
        </Stack.Item>
        <Stack.Item grow={3} styles={{ root: { flexBasis: 320 } }}>
            <Map.Leaflet.Root onLoad={loadPins} height='340px' components={{ marker: MARKER }} />
        </Stack.Item>
    </Stack>
}
