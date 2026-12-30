import React from 'react'
import { Toggle } from '@fluentui/react'
import { Flex, ILeafletComponents, Map, useDataProvider, useMapRecord } from '@talxis/frontend'
import { getStatus } from './vans'
import { listenToVans } from './server'
import { VanList } from './VanList'

const loadPins = () => ({ fieldMapping: { latitude: 'lat', longitude: 'lng' } })

const VanPin = (props: React.ComponentProps<typeof Map.Ui.Point>) => <Map.Ui.Point {...props} colors={{ background: getStatus(useMapRecord())?.Color }} />

const POINT: ILeafletComponents['point'] = { onRender: props => <VanPin {...props} /> }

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

    return <Flex.Row wrap gap={24}>
        <Flex.Fill grow={2} minWidth={260}>
            <Toggle label='Live from the vans' inlineLabel onText='On' offText='Off' checked={isLive} onChange={(_, checked) => setIsLive(!!checked)} />
            <VanList />
        </Flex.Fill>
        <Flex.Fill grow={3} minWidth={320}>
            <Map.Leaflet.Root onLoad={loadPins} height='340px' components={{ point: POINT }} />
        </Flex.Fill>
    </Flex.Row>
}
