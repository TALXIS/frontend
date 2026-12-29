import React from 'react'
import { Map, useDataProviderEvents, useMapRecord } from '@talxis/frontend'

//redraws when the selection changes
export const SelectedPin = (props: React.ComponentProps<typeof Map.Ui.Marker>) => {
    const provider = useDataProviderEvents(['onRecordsSelected'])
    const isSelected = provider.getSelectedRecordIds().includes(useMapRecord().getRecordId())
    return <Map.Ui.Marker {...props} colors={{ background: isSelected ? '#d13438' : undefined }} />
}
