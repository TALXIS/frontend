import React from 'react'
import { Map } from '@talxis/frontend'
import { OfficesControl } from '../OfficesControl'

const loadPins = () => ({ fieldMapping: { latitude: 'lat', longitude: 'lng' } })

const GridExample = () => <OfficesControl>
    <Map.Leaflet.Root onLoad={loadPins} components={{ marker: { onRender: props => <Map.Ui.Marker {...props} colors={{ background: '#107c10' }} /> } }} height='320px' />
</OfficesControl>
