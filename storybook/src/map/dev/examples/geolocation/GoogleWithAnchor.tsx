import React from 'react'
import { Text } from '@fluentui/react'
import { Map, createGeolocationModule } from '@talxis/frontend'
import { OfficesControl } from '../OfficesControl'

const loadPins = () => ({ fieldMapping: { latitude: 'lat', longitude: 'lng' } })

const ViennaAnchor = () => <Map.Anchor coordinates={{ latitude: 48.2082, longitude: 16.3738 }}>
    <Text variant='large' style={{ background: 'white', padding: 4, whiteSpace: 'nowrap' }}>Centred on Vienna</Text>
</Map.Anchor>


const modules = [createGeolocationModule()]

const GridExample = (props: { apiKey: string }) => <OfficesControl>
    <Map.GoogleMaps.Root apiKey={props.apiKey} onLoad={loadPins} modules={modules} height='320px'>
        <ViennaAnchor />
    </Map.GoogleMaps.Root>
</OfficesControl>
