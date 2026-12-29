import React from 'react'
import { Stack, Text } from '@fluentui/react'
import { Field, useDataProviderEvents } from '@talxis/frontend'
import { getStatus } from './vans'

export const VanList = () => {
    //a record reports onRecordLoaded when it is handed new values
    const vans = useDataProviderEvents(['onRecordLoaded']).getRecords()
    const parcels = vans.reduce((sum, van) => sum + Number(van.getValue('parcels')), 0)

    return <>
        <Text block variant='large'>{parcels} parcels to deliver</Text>
        {vans.map(van => <Stack key={van.getRecordId()} horizontal verticalAlign='center' horizontalAlign='space-between' styles={{ root: { padding: '8px 0' } }}>
            <Stack.Item>
                <Text block styles={{ root: { fontWeight: 600 } }}>{van.getFormattedValue('driver')}</Text>
                <Text>{van.getFormattedValue('parcels')} parcels left</Text>
            </Stack.Item>
            <Field.OptionSet label={getStatus(van)?.Label} color={getStatus(van)?.Color} />
        </Stack>)}
    </>
}
