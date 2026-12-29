import React from 'react'
import { Map } from '@talxis/frontend'
import { OfficesControl } from '../OfficesControl'

const loadPins = () => ({ fieldMapping: { latitude: 'lat', longitude: 'lng' } })

const GridExample = () => <OfficesControl>
    <Map.Leaflet.Root
        onLoad={loadPins}
        height='320px'
        components={{ marker: {
            onRender: props => <Map.Ui.Marker {...props} colors={{ background: '#107c10' }} components={{ pin: { onRender: () => <Map.Ui.Marker.Icon iconName='Shop' /> } }} />,
        } }} />
</OfficesControl>
