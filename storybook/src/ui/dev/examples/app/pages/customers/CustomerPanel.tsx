import { Form, usePcfContext } from '@talxis/frontend'
import type { IRawRecord } from '@talxis/frontend/data'
import { createField, RecordPanel } from '../../components/RecordPanel'
import { api } from '../../data/api'
import { CUSTOMER_METADATA, getCustomerColumns } from '../../data/columns'
import { getDay } from '../../data/days'
import { createFormRecord, readCustomer, toCustomerRow } from '../../data/providers'
import { createCustomerRules } from '../../data/rules'
import { useAppLabels } from '../../labels'

const LAYOUT = { lg: 2, sm: 2, xs: 1 }

interface ICustomerPanelProps {
    /** Left out for a new customer. */
    customer?: { id: string; name: string }
    onClose: () => void
    onSaved: (customerId: string) => void
}

export const CustomerPanel = (props: ICustomerPanelProps) => {
    const { customer } = props
    const labels = useAppLabels()
    const { formatting } = usePcfContext()
    let savedId = customer?.id ?? ''

    const createRow = (): IRawRecord => ({
        customerid: 'new', name: null, openrentals: 0, overduerentals: 0, segment: null, contact: null, phone: null, email: null, city: null, since: getDay(), notes: null,
    })

    const onLoad = async () => createFormRecord({
        row: customer ? toCustomerRow(await api.getCustomer(customer.id)) : createRow(),
        columns: getCustomerColumns(labels),
        metadata: CUSTOMER_METADATA,
        formatting,
        addRules: createCustomerRules(labels),
        save: async record => {
            savedId = (await api.saveCustomer({ ...readCustomer(record), id: customer?.id })).id
            return undefined
        },
    })

    return <RecordPanel title={customer?.name ?? labels.get('customers.new')} onLoad={onLoad} onClose={props.onClose} onSaved={() => props.onSaved(savedId)}>
        <Form.Section label={labels.get('customer.section')} layout={LAYOUT} cellLabelPosition='Top'>
            {['name', 'segment', 'city', 'since'].map(name => createField(name))}
        </Form.Section>
        <Form.Section label={labels.get('customer.contactSection')} layout={LAYOUT} cellLabelPosition='Top'>
            {['contact', 'phone', 'email'].map(name => createField(name))}
        </Form.Section>
        <Form.Section label={labels.get('customer.notes')} showLabel={false} showBar={false} layout={{ lg: 1 }} cellLabelPosition='Top'>
            {createField('notes')}
        </Form.Section>
    </RecordPanel>
}
