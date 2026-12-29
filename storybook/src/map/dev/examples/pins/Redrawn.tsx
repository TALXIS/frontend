import React from 'react'
import { DefaultButton, Text } from '@fluentui/react'
import { Map, useMapRecord, type IMap } from '@talxis/frontend'
import { OfficesControl } from '../OfficesControl'

const loadPins = () => ({ fieldMapping: { latitude: 'lat', longitude: 'lng' } })

//turned back upright inside the turned pin
const Letter = () => <Text style={{ transform: 'rotate(45deg)' }}>{useMapRecord().getFormattedValue('name')?.[0]}</Text>

const GridExample = () => {
    const [map, setMap] = React.useState<IMap>()

    const change = (values: Record<string, unknown>) => {
        const prague = map?.provider.getRecordsMap()['prague']
        Object.entries(values).forEach(([columnName, value]) => prague?.setValue(columnName, value))
    }

    return <OfficesControl>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8, marginBottom: 8 }}>
            <DefaultButton text='Rename Prague to Brno' onClick={() => change({ name: 'Brno' })} />
            <DefaultButton text='Move it to Brno' onClick={() => change({ lat: 49.1951, lng: 16.6068 })} />
            <DefaultButton text='Clear its position' onClick={() => change({ lat: null, lng: null })} />
            <DefaultButton text='Discard changes' onClick={() => map?.provider.clearChanges()} />
        </div>
        <Map.Leaflet.Root
            onLoad={loadPins}
            onReady={setMap}
            height='320px'
            components={{ marker: { pin: { dot: { onRender: () => <Letter /> } } } }} />
    </OfficesControl>
}
