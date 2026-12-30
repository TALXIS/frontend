import React from 'react'
import { DefaultButton, IconButton, Link, Text } from '@fluentui/react'
import { DatasetControl, ErrorState, Field, FitRow, Flex, Spinner, TooltipHost, useCompact, usePcfContext, type IDatasetControl } from '@talxis/frontend'
import { DateTimeBehavior, fromServerDate, isDate } from '@talxis/frontend/data'
import { ListWording } from '../../components/ListWording'
import { showRows } from '../../components/lists'
import { api } from '../../data/api'
import { getCustomerColumns, getRentalColumns, RENTAL_METADATA } from '../../data/columns'
import { ToolyardProvider, toRentalRow } from '../../data/providers'
import type { ICustomerDetails } from '../../data/types'
import { useAppLabels } from '../../labels'
import { RentalPanel } from '../rentals/RentalPanel'
import { RentalsGrid } from '../rentals/RentalsGrid'
import { CustomerPanel } from './CustomerPanel'

const SHOWN_RENTAL_COLUMNS = ['number', 'machine', 'status', 'duedate', 'total']

const Action = (props: { text: string; iconName: string; onClick: () => void }) => useCompact()
    ? <TooltipHost content={props.text}><IconButton iconProps={{ iconName: props.iconName }} ariaLabel={props.text} onClick={props.onClick} /></TooltipHost>
    : <DefaultButton text={props.text} iconProps={{ iconName: props.iconName }} onClick={props.onClick} />

interface ICustomerDetailsProps {
    customerId: string
    /** Offers the way back when the details stand in place of the list. */
    onBack?: () => void
    onChanged: () => void
}

/** One customer: how to reach them and what they rented. Give it the id as its key. */
export const CustomerDetails = (props: ICustomerDetailsProps) => {
    const { customerId } = props
    const labels = useAppLabels()
    const { formatting } = usePcfContext()
    const controlRef = React.useRef<IDatasetControl>()
    const [customer, setCustomer] = React.useState<ICustomerDetails>()
    const [loadError, setLoadError] = React.useState<string>()
    const [openedRental, setOpenedRental] = React.useState<{ rental?: { id: string; number: string } }>()
    const [isEditing, setIsEditing] = React.useState(false)

    const loadCustomer = async () => {
        try {
            setCustomer(await api.getCustomer(customerId))
            setLoadError(undefined)
        }
        catch (error) {
            setLoadError(error instanceof Error ? error.message : String(error))
        }
    }

    React.useEffect(() => { loadCustomer() }, [])

    const loadRows = async () => (await api.getRentals(customerId)).map(toRentalRow)

    const onLoad = async () => ({
        provider: new ToolyardProvider({
            dataSource: await loadRows(),
            columns: getRentalColumns(labels).map(column => ({ ...column, aggregation: undefined, isHidden: !SHOWN_RENTAL_COLUMNS.includes(column.name) })),
            metadata: RENTAL_METADATA,
            formatting,
            sorting: [{ name: 'startdate', sortDirection: 1 }],
        }),
    })

    const onSaved = async () => {
        setOpenedRental(undefined)
        setIsEditing(false)
        props.onChanged()
        await loadCustomer()
        await showRows(controlRef.current, await loadRows())
    }

    if (loadError) {
        return <ErrorState.Root title={loadError} onRetry={loadCustomer} />
    }
    if (!customer) {
        return <Flex.Root align='center' justify='center'><Spinner /></Flex.Root>
    }

    const since: unknown = customer.since && fromServerDate(customer.since, DateTimeBehavior.DateOnly)
    const segment = getCustomerColumns(labels).find(({ name }) => name === 'segment')?.metadata?.OptionSet?.find(option => option.Value === customer.segment)

    return <Flex.Root overflow='auto' padding={16} gap={16}>
        <FitRow.Root>
            <FitRow.Start>
                {props.onBack && <IconButton iconProps={{ iconName: 'Back' }} title={labels.get('app.back')} ariaLabel={labels.get('app.back')} onClick={props.onBack} />}
                <Flex.Shrink minWidth={80}><Text as='h1' variant='xLarge' nowrap title={customer.name}>{customer.name}</Text></Flex.Shrink>
            </FitRow.Start>
            <FitRow.End>
                <Action text={labels.get('app.edit')} iconName='Edit' onClick={() => setIsEditing(true)} />
                <Action text={labels.get('rentals.new')} iconName='Add' onClick={() => setOpenedRental({})} />
            </FitRow.End>
        </FitRow.Root>
        <Flex.Row wrap gap={16}>
            <Flex.Column fill minWidth={240}>
                <Field.List>
                    <Field.Value label={labels.get('customer.contact')} iconName='Contact'>{customer.contact}</Field.Value>
                    <Field.Value label={labels.get('customer.phone')} iconName='Phone'><Link href={`tel:${customer.phone.replace(/\s/g, '')}`}>{customer.phone}</Link></Field.Value>
                    {customer.email && <Field.Value label={labels.get('customer.email')} iconName='Mail'><Link href={`mailto:${customer.email}`}>{customer.email}</Link></Field.Value>}
                </Field.List>
            </Flex.Column>
            <Flex.Column fill minWidth={240}>
                <Field.List>
                    {segment && <Field.Value label={labels.get('customer.segment')} iconName='Tag'>{segment.Label}</Field.Value>}
                    {customer.city && <Field.Value label={labels.get('customer.city')} iconName='POI'>{customer.city}</Field.Value>}
                    {isDate(since) && <Field.Value label={labels.get('customer.since')} iconName='Calendar'>{formatting.formatDateShort(since)}</Field.Value>}
                </Field.List>
            </Flex.Column>
        </Flex.Row>
        {customer.notes && <Text>{customer.notes}</Text>}
        <Text as='h2' variant='mediumPlus'>{labels.get('customer.rentals')}</Text>
        <Flex.Column>
            <ListWording empty={labels.get('customer.noRentals')}>
                <DatasetControl.Root onLoad={onLoad} height='360px' onSetup={control => { controlRef.current = control }}>
                    <DatasetControl.Notifications />
                    <DatasetControl.Body><RentalsGrid onOpen={rental => setOpenedRental({ rental })} /></DatasetControl.Body>
                </DatasetControl.Root>
            </ListWording>
        </Flex.Column>
        {openedRental && <RentalPanel rental={openedRental.rental} customer={customer} onClose={() => setOpenedRental(undefined)} onSaved={onSaved} />}
        {isEditing && <CustomerPanel customer={customer} onClose={() => setIsEditing(false)} onSaved={onSaved} />}
    </Flex.Root>
}
