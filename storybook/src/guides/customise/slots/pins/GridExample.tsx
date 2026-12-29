import React from 'react'
import { DatasetControl, Map, useMapRecord } from '@talxis/frontend'
import { loadStores, STATUSES } from './stores'

//a component, so it may call React hooks
const StorePin = (props: React.ComponentProps<typeof Map.Ui.Point>) => {
    const status = Number(useMapRecord().getValue('status'))
    return <Map.Ui.Point {...props} colors={{ background: STATUSES.find(option => option.Value === status)?.Color }} />
}

const loadPins = () => ({ fieldMapping: { latitude: 'lat', longitude: 'lng' } })

const GridExample = () => <DatasetControl.Root onLoad={loadStores} height='440px'>
    <DatasetControl.Header>
        <DatasetControl.Header.Start>
            <DatasetControl.ViewSwitcher />
        </DatasetControl.Header.Start>
    </DatasetControl.Header>
    <DatasetControl.Body>
        <Map.Leaflet.Root onLoad={loadPins} components={{ point: { onRender: props => <StorePin {...props} /> } }} />
    </DatasetControl.Body>
</DatasetControl.Root>
