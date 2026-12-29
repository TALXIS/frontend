import React from 'react'
import { Map, createGeolocationModule } from '@talxis/frontend'
import { OfficesControl } from '../OfficesControl'
import { loadNoOffices } from '../offices'

const loadPins = () => ({ fieldMapping: { latitude: 'lat', longitude: 'lng' } })

const DashedRing = (props: { diameter: number }) => <div style={{
    position: 'absolute',
    width: props.diameter,
    height: props.diameter,
    boxSizing: 'border-box',
    border: '2px dashed crimson',
}} />

const modules = [createGeolocationModule({ components: { ring: { onRender: ({ diameter }) => <DashedRing diameter={diameter} /> } } })]

const GridExample = () => <OfficesControl onLoad={loadNoOffices}>
    <Map.Leaflet.Root onLoad={loadPins} modules={modules} height='320px' />
</OfficesControl>
