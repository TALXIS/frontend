import React from 'react'
import { Map } from '@talxis/frontend'
import { OfficesControl } from '../OfficesControl'

const loadPins = () => ({ fieldMapping: { latitude: 'lat', longitude: 'lng' } })

const GridExample = () => <OfficesControl>
    <Map.Leaflet.Root
        onLoad={loadPins}
        height='320px'
        components={{ point: {
            onRender: props => <Map.Ui.Point {...props} colors={{ background: '#107c10' }} components={{ pin: { onRender: () => <Map.Ui.Point.Icon iconName='Shop' /> } }} />,
        } }} />
</OfficesControl>
