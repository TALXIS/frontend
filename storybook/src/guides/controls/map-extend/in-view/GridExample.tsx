import React from 'react'
import { DatasetControl, Map } from '@talxis/frontend'
import { loadStores } from './stores'
import { BUBBLE_PINS } from './SalesBubble'
import { InView } from './InView'

const loadPins = () => ({ fieldMapping: { latitude: 'lat', longitude: 'lng' } })

const GridExample = () => <DatasetControl.Root onLoad={loadStores}>
    <DatasetControl.Header>
        <DatasetControl.Header.End>
            <DatasetControl.QuickFind />
        </DatasetControl.Header.End>
    </DatasetControl.Header>
    <DatasetControl.Body>
        <Map.Leaflet.Root onLoad={loadPins} height='460px' components={{ marker: { pin: BUBBLE_PINS } }}>
            <InView />
        </Map.Leaflet.Root>
    </DatasetControl.Body>
</DatasetControl.Root>
