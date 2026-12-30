import React from 'react'
import { DatasetControl, Field, Flex, Map } from '@talxis/frontend'
import { loadSites, STATUSES } from './sites'
import { SITE_POINT } from './SitePoint'

const loadPins = () => ({ fieldMapping: { latitude: 'lat', longitude: 'lng' } })

const GridExample = () => <DatasetControl.Root onLoad={loadSites}>
    <DatasetControl.Header>
        <DatasetControl.Header.Start>
            <DatasetControl.Ribbon />
        </DatasetControl.Header.Start>
        <DatasetControl.Header.End>
            <DatasetControl.QuickFind />
        </DatasetControl.Header.End>
    </DatasetControl.Header>
    <DatasetControl.Body>
        <Map.Leaflet.Root onLoad={loadPins} height='460px' components={{ point: SITE_POINT }} />
    </DatasetControl.Body>
    <DatasetControl.Footer>
        <DatasetControl.Footer.Start>
            <Flex.Row wrap gap={8}>
                {STATUSES.map(status => <Field.OptionSet key={status.Value} label={status.Label} color={status.Color} />)}
            </Flex.Row>
        </DatasetControl.Footer.Start>
    </DatasetControl.Footer>
</DatasetControl.Root>
