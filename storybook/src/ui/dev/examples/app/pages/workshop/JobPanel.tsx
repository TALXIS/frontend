import { Text } from '@fluentui/react'
import { Form } from '@talxis/frontend'
import { createField, RecordPanel } from '../../components/RecordPanel'
import { matches, ReferenceLookup } from '../../components/ReferenceLookup'
import { api } from '../../data/api'
import { getSubtasks } from '../../data/workshop'
import { useAppLabels } from '../../labels'
import type { IOpenedJob } from './job-store'

const LAYOUT = { lg: 2, sm: 2, xs: 1 }

const searchMachines = async (query: string) => (await api.getMachines()).filter(machine => matches(query, machine.name, machine.code))

const MACHINE_LOOKUP = { onRenderControl: (props: { disabled: boolean }) => <ReferenceLookup tableName='machine' disabled={props.disabled} onSearch={searchMachines} /> }

export const JobPanel = (props: { job: IOpenedJob; onDismiss: () => void }) => {
    const { task, onClose } = props.job
    const labels = useAppLabels()
    const hasTasks = getSubtasks(task.getRecordId()).length > 0

    const close = () => {
        onClose()
        props.onDismiss()
    }

    return <RecordPanel title={task.getFormattedValue('subject') ?? ''} onLoad={async () => task} onClose={close} onSaved={close}>
        <Form.Section label={labels.get('workshop.task')} layout={LAYOUT} cellLabelPosition='Top'>
            {createField('subject')}
            <Form.Field name='machine'><Form.Cell><Form.Control components={MACHINE_LOOKUP} /></Form.Cell></Form.Field>
            {createField('kind')}
            {createField('mechanic')}
            {createField('start', { disabled: hasTasks })}
            {createField('due', { disabled: hasTasks })}
            {createField('done', { disabled: hasTasks })}
        </Form.Section>
        {hasTasks && <Text variant='small'>{labels.get('workshop.rolledUp')}</Text>}
        <Form.Section label={labels.get('workshop.notes')} showLabel={false} showBar={false} layout={{ lg: 1 }} cellLabelPosition='Top'>
            {createField('notes')}
        </Form.Section>
    </RecordPanel>
}
