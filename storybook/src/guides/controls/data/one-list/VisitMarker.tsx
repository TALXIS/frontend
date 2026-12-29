import React from 'react'
import { Link } from '@fluentui/react'
import { ILeafletComponents, Map, useMapRecord } from '@talxis/frontend'
import { DONE, STATUSES } from './visits'

const VisitPin = (props: React.ComponentProps<typeof Map.Ui.Marker>) => {
    const status = Number(useMapRecord().getValue('status'))
    return <Map.Ui.Marker {...props} colors={{ background: STATUSES.find(option => option.Value === status)?.Color }} />
}

const VisitPopup = () => {
    const visit = useMapRecord()

    const finish = () => {
        visit.setValue('status', DONE)
        visit.save()
    }

    return <>
        <Map.Popup.Header statusColumnName='status' />
        <Map.Ui.Popup.Body>
            <Map.Popup.FieldList>
                <Map.Popup.Field columnName='time' iconName='Clock' />
                <Map.Popup.Field columnName='technician' iconName='Contact' />
            </Map.Popup.FieldList>
        </Map.Ui.Popup.Body>
        <Map.Ui.Popup.Footer>
            <Map.Ui.Popup.Footer.End>
                <Link disabled={Number(visit.getValue('status')) === DONE} onClick={finish}>Mark as done</Link>
            </Map.Ui.Popup.Footer.End>
        </Map.Ui.Popup.Footer>
    </>
}

export const VISIT_MARKER: ILeafletComponents['marker'] = {
    onRender: props => <VisitPin {...props} />,
    popup: { onRender: () => <VisitPopup /> },
}
