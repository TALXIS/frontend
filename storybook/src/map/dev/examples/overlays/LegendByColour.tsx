import React from 'react'
import { Map, useMapRecord } from '@talxis/frontend'
import { OfficesControl } from '../OfficesControl'

const loadPins = () => ({ fieldMapping: { latitude: 'lat', longitude: 'lng' } })

const HEAD_OFFICE = '#107c10'
const BRANCH = '#ca5010'

const OfficePin = (props: React.ComponentProps<typeof Map.Ui.Marker>) => {
    const isHeadOffice = useMapRecord().getRecordId() === 'prague'
    return <Map.Ui.Marker {...props} colors={{ background: isHeadOffice ? HEAD_OFFICE : BRANCH }} />
}

const GridExample = () => <OfficesControl>
    <Map.Leaflet.Root onLoad={loadPins} height='320px' components={{ marker: { onRender: props => <OfficePin {...props} /> } }}>
        <Map.Overlay position='bottomLeft'>
            <Map.Legend>
                <Map.Legend.Item color={HEAD_OFFICE} text='Head office' />
                <Map.Legend.Item color={BRANCH} text='Branch' />
            </Map.Legend>
        </Map.Overlay>
    </Map.Leaflet.Root>
</OfficesControl>
