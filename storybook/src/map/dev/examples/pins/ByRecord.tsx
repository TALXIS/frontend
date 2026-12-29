import React from 'react'
import { Map, useMapRecord } from '@talxis/frontend'
import { OfficesControl } from '../OfficesControl'

const loadPins = () => ({ fieldMapping: { latitude: 'lat', longitude: 'lng' } })

const OfficePin = (props: React.HTMLAttributes<HTMLDivElement>) => {
    switch (useMapRecord().getRecordId()) {
        case 'prague':
            return <Map.Ui.Point.Icon iconName='Shop' />
        case 'vienna':
            return <Map.Ui.Point.Image url='./logo.png' />
        default:
            return <div {...props} />
    }
}

const GridExample = () => <OfficesControl>
    <Map.Leaflet.Root
        onLoad={loadPins}
        height='320px'
        components={{ point: {
            onRender: props => <Map.Ui.Point {...props} colors={{ background: '#107c10' }} components={{ pin: { onRender: pin => <OfficePin {...pin} /> } }} />,
        } }} />
</OfficesControl>
