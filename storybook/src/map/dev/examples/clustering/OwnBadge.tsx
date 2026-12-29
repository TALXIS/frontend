import React from 'react'
import { PrimaryButton } from '@fluentui/react'
import { Map, createClusteringModule } from '@talxis/frontend'
import { OfficesControl } from '../OfficesControl'
import { loadManyOffices } from './manyOffices'

const loadPins = () => ({ fieldMapping: { latitude: 'lat', longitude: 'lng' } })

const MODULES = [createClusteringModule({
    radius: 80,
    components: {
        badge: { onRender: props => <PrimaryButton text={`${props.count} offices`} ariaLabel={props.label} onClick={props.onClick} /> },
    },
})]

const GridExample = () => <OfficesControl onLoad={loadManyOffices}>
    <Map.Leaflet.Root onLoad={loadPins} modules={MODULES} height='420px' />
</OfficesControl>
