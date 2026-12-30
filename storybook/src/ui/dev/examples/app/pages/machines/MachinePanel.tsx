import { Form, useField, usePcfContext } from '@talxis/frontend'
import type { IRawRecord } from '@talxis/frontend/data'
import { Text } from '@fluentui/react'
import { createField, RecordPanel } from '../../components/RecordPanel'
import { api } from '../../data/api'
import { getMachineColumns, MACHINE_METADATA } from '../../data/columns'
import { getDay } from '../../data/days'
import { createFormRecord, readMachine, toMachineRow } from '../../data/providers'
import { createMachineRules } from '../../data/rules'
import { AVAILABILITY, CONDITION } from '../../data/types'
import { useAppLabels } from '../../labels'
import { useSettings } from '../../settings'

const LAYOUT = { lg: 2, sm: 2, xs: 1 }

const ReadOnlyCell = (props: { name: string }) => {
    const field = useField(props.name)
    return <Form.Cell label={field?.getColumn().displayName}><Text>{field?.getFormattedValue() || '---'}</Text></Form.Cell>
}

interface IMachinePanelProps {
    /** Left out for a new machine. */
    machine?: { id: string; name: string }
    onClose: () => void
    onSaved: () => void
}

export const MachinePanel = (props: IMachinePanelProps) => {
    const { machine } = props
    const labels = useAppLabels()
    const { formatting } = usePcfContext()
    const { settings } = useSettings()

    const createRow = (): IRawRecord => ({
        machineid: 'new', code: null, name: null, category: null, condition: CONDITION.good, availability: AVAILABILITY.available,
        branch: settings.homeBranch, dailyrate: null, nextservice: null, purchased: getDay(), notes: null,
    })

    const onLoad = async () => createFormRecord({
        row: machine ? toMachineRow(await api.getMachine(machine.id)) : createRow(),
        columns: getMachineColumns(labels),
        metadata: MACHINE_METADATA,
        formatting,
        addRules: createMachineRules(labels),
        save: async record => {
            await api.saveMachine({ ...readMachine(record), id: machine?.id })
            return undefined
        },
    })

    return <RecordPanel title={machine?.name ?? labels.get('machines.new')} onLoad={onLoad} onClose={props.onClose} onSaved={props.onSaved}>
        <Form.Section label={labels.get('machine.section')} layout={LAYOUT} cellLabelPosition='Top'>
            {['name', 'category', 'branch', 'condition', 'dailyrate', 'purchased'].map(name => createField(name))}
            {machine && <ReadOnlyCell name='availability' />}
            {machine && <ReadOnlyCell name='nextservice' />}
        </Form.Section>
        <Form.Section label={labels.get('machine.notes')} showLabel={false} showBar={false} layout={{ lg: 1 }} cellLabelPosition='Top'>
            {createField('notes')}
        </Form.Section>
    </RecordPanel>
}
