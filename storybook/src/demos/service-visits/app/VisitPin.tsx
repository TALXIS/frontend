import { Map, useDataProviderEvents, useMapRecord, type ILeafletComponents } from '@talxis/frontend'
import { Text } from '@fluentui/react'
import { NOBODY_COLOUR, TECHNICIANS } from './visits'

/** The technician's colour, and which stop of their day the visit is. */
const useStop = () => {
    const visit = useMapRecord()
    //draws again when a visit is given to somebody
    const provider = useDataProviderEvents(['onNewDataLoaded', 'onRecordColumnValueChanged'])
    const technician = TECHNICIANS.find(candidate => candidate.Value === Number(visit.getValue('technician')))
    if (!technician) {
        return { color: NOBODY_COLOUR, text: '!' }
    }
    //the views sort the visits by time
    const day = provider.getRecords().filter(record => Number(record.getValue('technician')) === technician.Value)
    return { color: technician.Color, text: `${day.findIndex(record => record.getRecordId() === visit.getRecordId()) + 1}` }
}

//turned back upright inside the turned teardrop
const StopNumber = () => <Text style={{ fontWeight: 600, transform: 'rotate(45deg)' }}>{useStop().text}</Text>

//the customer's name shows on hover
const VisitPin = (props: React.ComponentProps<typeof Map.Ui.Marker>) => {
    const { color } = useStop()
    const customer = useMapRecord().getFormattedValue('customer') ?? undefined
    return <Map.Ui.Marker {...props} colors={{ background: color }} components={{
        onRender: box => <div {...box} title={customer} />,
        pin: { dot: { onRender: () => <StopNumber /> } },
    }} />
}

//the marker's slots, for components.marker
export const VISIT_PIN: ILeafletComponents['marker'] = {
    onRender: props => <VisitPin {...props} />,
}
