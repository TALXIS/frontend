import React from 'react'
import { hsv2hex } from '@fluentui/react'
import { Map, useMapRecord } from '@talxis/frontend'
import { OfficesControl } from '../OfficesControl'

const loadPins = () => ({ fieldMapping: { latitude: 'lat', longitude: 'lng' } })

const REGIONS = Array.from({ length: 30 }, (_, index) => ({ text: `Sales region ${index + 1}`, color: `#${hsv2hex(index * 12, 80, 70)}` }))

const OFFICE_REGIONS: Record<string, number> = { prague: 1, vienna: 12, berlin: 23 }

const OfficePin = (props: React.ComponentProps<typeof Map.Ui.Marker>) => {
    const region = REGIONS[OFFICE_REGIONS[useMapRecord().getRecordId()] - 1]
    return <Map.Ui.Marker {...props} colors={{ background: region.color }} />
}

const GridExample = () => <OfficesControl>
    <Map.Leaflet.Root onLoad={loadPins} height='320px' components={{ marker: { onRender: props => <OfficePin {...props} /> } }}>
        <Map.Overlay>
            <Map.Legend>
                {REGIONS.map(region => <Map.Legend.Item key={region.text} {...region} />)}
            </Map.Legend>
        </Map.Overlay>
    </Map.Leaflet.Root>
</OfficesControl>
