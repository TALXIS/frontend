import React from 'react'
import { Icon } from '@fluentui/react'
import { Map, useMapRecord } from '@talxis/frontend'
import { OfficesControl } from '../OfficesControl'

const loadPins = () => ({ fieldMapping: { latitude: 'lat', longitude: 'lng' } })

const OfficeIcon = () => <Map.Ui.Marker.Icon iconName={useMapRecord().getRecordId() === 'prague' ? 'CityNext' : 'Shop'} />

const GridExample = () => <OfficesControl>
    <Map.Leaflet.Root onLoad={loadPins} height='320px' components={{ marker: { pin: { onRender: () => <OfficeIcon /> } } }}>
        <Map.Overlay>
            <Map.Legend>
                <Map.Legend.Item text='Head office' components={{ swatch: { onRender: ({ color }) => <Icon iconName='CityNext' style={{ color }} /> } }} />
                <Map.Legend.Item text='Shop' components={{ swatch: { onRender: ({ color }) => <Icon iconName='Shop' style={{ color }} /> } }} />
            </Map.Legend>
        </Map.Overlay>
    </Map.Leaflet.Root>
</OfficesControl>
