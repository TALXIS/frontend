import React from 'react'
import { Text } from '@fluentui/react'
import { Map, useMapRecord } from '@talxis/frontend'
import { OfficesControl } from '../OfficesControl'

const loadPins = () => ({ fieldMapping: { latitude: 'lat', longitude: 'lng' } })

//turned back upright inside the turned pin
const Letter = () => <Text style={{ transform: 'rotate(45deg)' }}>{useMapRecord().getFormattedValue('name')?.[0]}</Text>

const GridExample = () => <OfficesControl>
    <Map.Leaflet.Root
        onLoad={loadPins}
        height='320px'
        components={{ marker: {
            onRender: props => <Map.Ui.Marker {...props} colors={{ background: '#ffd335' }} components={{ pin: { dot: { onRender: () => <Letter /> } } }} />,
        } }} />
</OfficesControl>
