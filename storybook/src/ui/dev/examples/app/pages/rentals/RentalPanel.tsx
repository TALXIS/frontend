import React from 'react'
import { Text } from '@fluentui/react'
import { Form, useField, useForm, usePcfContext } from '@talxis/frontend'
import { DateTimeBehavior, fromServerDate, isDate, type IRawRecord } from '@talxis/frontend/data'
import { ReferenceLookup, matches } from '../../components/ReferenceLookup'
import { createField, RecordPanel } from '../../components/RecordPanel'
import { api } from '../../data/api'
import { getRentalColumns, RENTAL_METADATA } from '../../data/columns'
import { addDays, getChargedDays, getDay, toDay } from '../../data/days'
import { createFormRecord, CURRENCY, readRental, toRentalRow } from '../../data/providers'
import { createRentalRules } from '../../data/rules'
import { CONDITION, RENTAL_STATUS } from '../../data/types'
import { useAppLabels } from '../../labels'
import { useSettings } from '../../settings'

const LAYOUT = { lg: 2, sm: 2, xs: 1 }

const searchCustomers = async (query: string) => (await api.getCustomers()).filter(customer => matches(query, customer.name, customer.contact))

const searchMachines = async (query: string) => (await api.getMachines())
    .filter(machine => machine.condition !== CONDITION.broken && matches(query, machine.name, machine.code))
    .map(({ id, code, name }) => ({ id, name: `${name} (${code})` }))

const CUSTOMER_LOOKUP = { onRenderControl: (props: { disabled: boolean }) => <ReferenceLookup tableName='customer' disabled={props.disabled} onSearch={searchCustomers} /> }

//a chosen machine brings its price and branch
const MachineLookup = (props: { disabled: boolean }) => {
    const form = useForm()
    const onPicked = async (id: string) => {
        const machine = await api.getMachine(id)
        form.getField('dailyrate').setValue(machine.dailyRate)
        form.getField('branch').setValue(machine.branch)
    }
    return <ReferenceLookup tableName='machine' disabled={props.disabled} onSearch={searchMachines} onPicked={onPicked} />
}

const MACHINE_LOOKUP = { onRenderControl: (props: { disabled: boolean }) => <MachineLookup disabled={props.disabled} /> }

const TotalCell = () => {
    const labels = useAppLabels()
    const { formatting } = usePcfContext()
    const start = toDay(useField('startdate')?.getValue())
    const due = toDay(useField('duedate')?.getValue())
    const rate: unknown = useField('dailyrate')?.getValue()
    const isKnown = start && due && due >= start && typeof rate === 'number'
    const days = isKnown ? getChargedDays(start, due) : 0
    return <Form.Cell label={labels.get('rental.total')}>
        <Text>{isKnown ? `${formatting.formatCurrency(days * rate, 2, CURRENCY)} (${labels.get('app.days', { count: days })})` : '---'}</Text>
    </Form.Cell>
}

const ReturnedField = () => {
    const isReturned = Number(useField('status')?.getValue()) === RENTAL_STATUS.returned
    return <Form.Field name='returneddate' requiredLevel={isReturned ? 2 : 0}>
        {isReturned && <Form.Cell requiredLevel={2}><Form.Control /></Form.Cell>}
    </Form.Field>
}

const SiteField = () => {
    const isDelivered = useField('isdelivered')?.getValue() === '1'
    return <Form.Field name='site' requiredLevel={isDelivered ? 2 : 0}>
        <Form.Cell requiredLevel={isDelivered ? 2 : 0}><Form.Control /></Form.Cell>
    </Form.Field>
}

interface IRentalPanelProps {
    /** Left out for a new rental. */
    rental?: { id: string; number: string }
    /** The customer a new rental starts with. */
    customer?: { id: string; name: string }
    onClose: () => void
    onSaved: () => void
}

export const RentalPanel = (props: IRentalPanelProps) => {
    const { rental, customer } = props
    const labels = useAppLabels()
    const { formatting } = usePcfContext()
    const { settings } = useSettings()

    const createRow = (): IRawRecord => ({
        rentalid: 'new', number: null, machine: null, returneddate: null, dailyrate: null, total: null, site: null, notes: null,
        customer: customer ? [{ entityType: 'customer', id: customer.id, name: customer.name }] : null,
        status: RENTAL_STATUS.out, branch: settings.homeBranch, startdate: getDay(), duedate: addDays(getDay(), settings.rentalDays), deposit: 0, isdelivered: false,
    })

    const formatDay = (day: string) => {
        const date: unknown = fromServerDate(day, DateTimeBehavior.DateOnly)
        return isDate(date) ? formatting.formatDateShort(date) : day
    }

    const onLoad = async () => createFormRecord({
        row: rental ? toRentalRow(await api.getRental(rental.id)) : createRow(),
        columns: getRentalColumns(labels),
        metadata: RENTAL_METADATA,
        formatting,
        addRules: createRentalRules(labels),
        save: async record => {
            const result = await api.saveRental({ ...readRental(record), id: rental?.id })
            return result.success ? undefined : labels.get('rental.conflict', { number: result.conflict.number, start: formatDay(result.conflict.start), due: formatDay(result.conflict.due) })
        },
    })

    return <RecordPanel
        title={rental ? labels.get('rental.title', { number: rental.number }) : labels.get('rentals.new')}
        onLoad={onLoad}
        onClose={props.onClose}
        onSaved={props.onSaved}
        onFieldValueChanged={(name, form) => {
            const isReturned = Number(form.getField('status').getValue()) === RENTAL_STATUS.returned
            if (name === 'status' && isReturned && !form.getField('returneddate').getValue()) {
                form.getField('returneddate').setValue(fromServerDate(getDay(), DateTimeBehavior.DateOnly))
            }
        }}
    >
        <Form.Section label={labels.get('rental.section')} layout={LAYOUT} cellLabelPosition='Top'>
            <Form.Field name='customer'><Form.Cell><Form.Control components={CUSTOMER_LOOKUP} /></Form.Cell></Form.Field>
            <Form.Field name='machine'><Form.Cell><Form.Control components={MACHINE_LOOKUP} /></Form.Cell></Form.Field>
            {createField('status')}
            {createField('branch')}
            <ReturnedField />
        </Form.Section>
        <Form.Section label={labels.get('rental.dates')} layout={LAYOUT} cellLabelPosition='Top'>
            {createField('startdate')}
            {createField('duedate')}
            {createField('dailyrate')}
            {createField('deposit')}
            <TotalCell />
        </Form.Section>
        <Form.Section label={labels.get('rental.delivery')} layout={{ lg: 1 }} cellLabelPosition='Top'>
            {createField('isdelivered')}
            <SiteField />
            {createField('notes')}
        </Form.Section>
    </RecordPanel>
}
