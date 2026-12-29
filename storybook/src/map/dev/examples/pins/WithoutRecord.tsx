import React from 'react'
import { Link, Text } from '@fluentui/react'
import { Map, useMapPoint, useMapRecord, type ILeafletComponents, type IMap, type IPoint } from '@talxis/frontend'
import { OfficesControl } from '../OfficesControl'

const loadPins = () => ({ fieldMapping: { latitude: 'lat', longitude: 'lng' } })

const MEETING: IPoint = { id: 'meeting', latitude: 49.8209, longitude: 18.2625, getRecord: () => undefined }

const addMeeting = (map: IMap) => {
    map.hooks.points.add(points => { points.push(MEETING) })
}

const OfficeName = () => <Text>{useMapRecord().getFormattedValue('name')}</Text>

const PointPopup = () => useMapPoint() === MEETING
    ? <Text>We meet here. <Link href='https://www.openstreetmap.org' target='_blank'>Plan the way</Link></Text>
    : <OfficeName />

const COMPONENTS: ILeafletComponents = {
    point: { popup: { onRender: () => <PointPopup /> } },
}

const GridExample = () => <OfficesControl>
    <Map.Leaflet.Root onLoad={loadPins} onSetup={addMeeting} height='320px' components={COMPONENTS} />
</OfficesControl>
