import React from 'react'
import { Map } from '@talxis/frontend'
import { OfficesControl } from '../OfficesControl'

const loadPins = () => ({ fieldMapping: { latitude: 'lat', longitude: 'lng' } })

const GridExample = () => <OfficesControl>
    <Map.Leaflet.Root
        onLoad={loadPins}
        height='320px'
        tileUrl='https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'
        attribution={'Tiles &copy; <a href="https://www.esri.com">Esri</a>'}
        zoom={{ max: 19 }} />
</OfficesControl>
