import React from 'react'
import { Stack } from '@fluentui/react'
import { DatasetControl, Field, Map } from '@talxis/frontend'
import { loadSites, STATUSES } from './sites'
import { SITE_MARKER } from './SiteMarker'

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
        <Map.Leaflet.Root onLoad={loadPins} height='460px' components={{ marker: SITE_MARKER }} />
    </DatasetControl.Body>
    <DatasetControl.Footer>
        <DatasetControl.Footer.Start>
            <Stack horizontal wrap tokens={{ childrenGap: 8 }}>
                {STATUSES.map(status => <Field.OptionSet key={status.Value} label={status.Label} color={status.Color} />)}
            </Stack>
        </DatasetControl.Footer.Start>
    </DatasetControl.Footer>
</DatasetControl.Root>
