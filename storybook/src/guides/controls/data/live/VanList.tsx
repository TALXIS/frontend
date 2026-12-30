import React from 'react'
import { Text } from '@fluentui/react'
import { Field, Flex, useDataProviderEvents } from '@talxis/frontend'
import { getStatus } from './vans'

export const VanList = () => {
    //a record reports onRecordLoaded when it is handed new values
    const vans = useDataProviderEvents(['onRecordLoaded']).getRecords()
    const parcels = vans.reduce((sum, van) => sum + Number(van.getValue('parcels')), 0)

    return <>
        <Text block variant='large'>{parcels} parcels to deliver</Text>
        {vans.map(van => <Flex.Row key={van.getRecordId()} padding='8px 0' align='center' justify='space-between'>
            <div>
                <Text block styles={{ root: { fontWeight: 600 } }}>{van.getFormattedValue('driver')}</Text>
                <Text>{van.getFormattedValue('parcels')} parcels left</Text>
            </div>
            <Field.OptionSet label={getStatus(van)?.Label} color={getStatus(van)?.Color} />
        </Flex.Row>)}
    </>
}
