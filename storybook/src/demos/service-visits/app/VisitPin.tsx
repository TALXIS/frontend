import { Map, useDataProviderEvents, useMapRecord, type ILeafletComponents } from '@talxis/frontend'
import type { IRecord } from '@talxis/frontend/data'
import { Text } from '@fluentui/react'
import { NOBODY_COLOUR, TECHNICIANS } from './visits'

const findTechnician = (visit: IRecord) => TECHNICIANS.find(technician => technician.Value === Number(visit.getValue('technician')))

/** Which stop of the technician's day the visit is. */
const StopNumber = () => {
    const visit = useMapRecord()
    //the number also depends on the other visits, which do not redraw this pin
    const provider = useDataProviderEvents(['onRecordColumnValueChanged'])
    const technician = findTechnician(visit)
    //the views sort the visits by time
    const day = provider.getRecords().filter(record => findTechnician(record) === technician)
    //turned back upright inside the turned pin
    return <Text style={{ fontWeight: 600, transform: 'rotate(45deg)' }}>{technician ? day.indexOf(visit) + 1 : '!'}</Text>
}

//the customer's name shows on hover
const VisitPin = (props: React.ComponentProps<typeof Map.Ui.Marker>) => {
    const visit = useMapRecord()
    const customer = visit.getFormattedValue('customer') ?? undefined
    return <Map.Ui.Marker {...props} colors={{ background: findTechnician(visit)?.Color ?? NOBODY_COLOUR }} components={{
        onRender: box => <div {...box} title={customer} />,
        pin: { dot: { onRender: () => <StopNumber /> } },
    }} />
}

//the marker's slots, for components.marker
export const VISIT_PIN: ILeafletComponents['marker'] = {
    onRender: props => <VisitPin {...props} />,
}
