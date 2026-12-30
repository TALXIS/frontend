import React from 'react'
import { Flex, Map, DatasetControl, useDataProviderEvents } from '@talxis/frontend'
import { DefaultButton, Text } from '@fluentui/react'
import { loadVenues } from './venues'
import { VenuePin, VenuePopup } from './VenuePoint'

const loadPins = () => ({ fieldMapping: { latitude: 'lat', longitude: 'lng' } })

const Roadshow = () => {
    const provider = useDataProviderEvents(['onRecordsSelected'])
    const venues = provider.getSelectedRecordIds().map(id => provider.getRecordsMap()[id].getFormattedValue('name'))
    return <Flex.Row wrap gap={12} align='center'>
        <Text>Roadshow: {venues.length > 0 ? venues.join(', ') : 'no venues yet'}</Text>
        <DefaultButton text='Clear' disabled={venues.length === 0} onClick={() => provider.setSelectedRecordIds([])} />
    </Flex.Row>
}

const GridExample = () => <DatasetControl.Root onLoad={loadVenues}>
    <DatasetControl.Header>
        <DatasetControl.Header.End>
            <DatasetControl.QuickFind />
        </DatasetControl.Header.End>
    </DatasetControl.Header>
    <DatasetControl.Body>
        <Map.Leaflet.Root
            onLoad={loadPins}
            height='480px'
            components={{ point: { onRender: props => <VenuePin {...props} />, popup: { onRender: () => <VenuePopup /> } } }} />
    </DatasetControl.Body>
    <DatasetControl.Footer>
        <DatasetControl.Footer.Start>
            <Roadshow />
        </DatasetControl.Footer.Start>
    </DatasetControl.Footer>
</DatasetControl.Root>
