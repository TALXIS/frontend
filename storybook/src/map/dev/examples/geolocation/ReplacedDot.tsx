import React from 'react'
import { Text } from '@fluentui/react'
import { Map, createGeolocationModule } from '@talxis/frontend'
import { OfficesControl } from '../OfficesControl'
import { loadNoOffices } from '../offices'

const loadPins = () => ({ fieldMapping: { latitude: 'lat', longitude: 'lng' } })

const modules = [createGeolocationModule({ components: { dot: { onRender: () => <Text variant='xxLarge'>🧍</Text> } } })]

const GridExample = () => <OfficesControl onLoad={loadNoOffices}>
    <Map.Leaflet.Root onLoad={loadPins} modules={modules} height='320px' />
</OfficesControl>
