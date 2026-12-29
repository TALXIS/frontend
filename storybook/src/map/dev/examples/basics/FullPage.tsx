import React from 'react'
import { hsv2hex, Icon } from '@fluentui/react'
import { Map, useMapRecord } from '@talxis/frontend'
import { OfficesControl } from '../OfficesControl'

const loadPins = () => ({ fieldMapping: { latitude: 'lat', longitude: 'lng' } })

const REGIONS = Array.from({ length: 30 }, (_, index) => ({ text: `Sales region ${index + 1}`, color: `#${hsv2hex(index * 12, 80, 70)}` }))

const OFFICE_REGIONS: Record<string, number> = { prague: 1, vienna: 12, berlin: 23 }

const OfficePin = (props: React.ComponentProps<typeof Map.Ui.Marker>) => {
    const officeId = useMapRecord().getRecordId()
    const region = REGIONS[OFFICE_REGIONS[officeId] - 1]
    const iconName = officeId === 'prague' ? 'CityNext' : 'Shop'
    return <Map.Ui.Marker {...props} colors={{ background: region.color }} components={{ pin: { onRender: () => <Map.Ui.Marker.Icon iconName={iconName} /> } }} />
}

//without a height the map grows into what the control leaves it
const GridExample = () => <OfficesControl height='100%'>
    <Map.Leaflet.Root onLoad={loadPins} components={{ marker: { onRender: props => <OfficePin {...props} /> } }}>
        <Map.Overlay>
            <Map.Legend>
                {REGIONS.map(region => <Map.Legend.Item key={region.text} {...region} />)}
            </Map.Legend>
        </Map.Overlay>
        <Map.Overlay position='bottomLeft'>
            <Map.Legend>
                <Map.Legend.Item text='Head office' components={{ swatch: { onRender: () => <Icon iconName='CityNext' /> } }} />
                <Map.Legend.Item text='Shop' components={{ swatch: { onRender: () => <Icon iconName='Shop' /> } }} />
            </Map.Legend>
        </Map.Overlay>
    </Map.Leaflet.Root>
</OfficesControl>
