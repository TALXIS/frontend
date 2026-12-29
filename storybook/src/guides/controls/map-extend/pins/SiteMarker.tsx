import React from 'react'
import { Field, ILeafletComponents, Map, useMapRecord } from '@talxis/frontend'
import { getStatus, isLate } from './sites'

//turned back upright inside the turned pin
const SiteDot = (props: React.HTMLAttributes<HTMLDivElement>) => isLate(useMapRecord())
    ? <strong style={{ transform: 'rotate(45deg)' }}>!</strong>
    : <div {...props} />

const SitePin = (props: React.ComponentProps<typeof Map.Ui.Marker>) => <Map.Ui.Marker {...props} colors={{ background: getStatus(useMapRecord())?.Color }} components={{ pin: { dot: { onRender: dot => <SiteDot {...dot} /> } } }} />

const SitePopup = () => {
    const progress = Number(useMapRecord().getValue('progress'))
    return <>
        <Map.Popup.Header statusColumnName='status' />
        <Map.Ui.Popup.Body>
            <Field.Progress percent={progress} text={`${progress}%`} />
            <Map.Popup.FieldList>
                <Map.Popup.Field columnName='manager' iconName='Contact' />
                <Map.Popup.Field columnName='handover' iconName='Calendar' />
            </Map.Popup.FieldList>
        </Map.Ui.Popup.Body>
    </>
}

export const SITE_MARKER: ILeafletComponents['marker'] = {
    onRender: props => <SitePin {...props} />,
    popup: { onRender: () => <SitePopup /> },
}
