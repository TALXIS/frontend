import { Map } from '@talxis/frontend'

export const VisitCard = () => <>
    <Map.Popup.Header statusColumnName='technician' />
    <Map.Ui.Popup.Body>
        <Map.Popup.FieldList>
            <Map.Popup.Field columnName='job' iconName='Repair' />
            <Map.Popup.Field columnName='time' iconName='Clock' />
            <Map.Popup.Field columnName='bring' iconName='Toolbox' />
            <Map.Popup.Field columnName='phone' iconName='Phone' />
        </Map.Popup.FieldList>
    </Map.Ui.Popup.Body>
</>
