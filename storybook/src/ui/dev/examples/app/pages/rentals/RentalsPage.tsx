import React from 'react'
import { DatasetControl, useDatasetControl, useDataProvider, usePcfContext, type IDatasetControl, type IDatasetControlViewDefinition, type IDatasetControlViewsStore, type IRibbonCommand } from '@talxis/frontend'
import { Operators, Type, type IDataProvider, type IRecord } from '@talxis/frontend/data'
import { ListWording } from '../../components/ListWording'
import { escapeHtml, showRows } from '../../components/lists'
import { api } from '../../data/api'
import { getRentalColumns, RENTAL_METADATA } from '../../data/columns'
import { getDay } from '../../data/days'
import { createListProvider, toRentalRow } from '../../data/providers'
import { RENTAL_STATUS } from '../../data/types'
import { useAppLabels, type AppLabels } from '../../labels'
import { useSettings } from '../../settings'
import { RentalPanel } from './RentalPanel'
import { isOut, RentalsGrid } from './RentalsGrid'

const VIEW_COLUMNS: { [viewId: string]: string[] } = {
    all: ['number', 'customer', 'machine', 'status', 'startdate', 'duedate', 'returneddate', 'branch', 'total'],
    upcoming: ['number', 'customer', 'machine', 'status', 'startdate', 'duedate', 'branch', 'total'],
}
const DEFAULT_VIEW_COLUMNS = ['number', 'customer', 'machine', 'status', 'duedate', 'startdate', 'branch', 'total']

const getViews = (labels: AppLabels) => [
    { id: 'out', name: labels.get('rentals.viewOut'), default: true },
    { id: 'today', name: labels.get('rentals.viewToday') },
    { id: 'overdue', name: labels.get('rentals.viewOverdue') },
    { id: 'upcoming', name: labels.get('rentals.viewUpcoming') },
    { id: 'all', name: labels.get('rentals.viewAll') },
]

const getView = async (viewId: string, provider: IDataProvider): Promise<IDatasetControlViewDefinition> => {
    const hasStatus = (status: number) => ({ attributeName: 'status', conditionOperator: Operators.Equal.Value, value: String(status) })
    const conditions: { [viewId: string]: ComponentFramework.PropertyHelper.DataSetApi.ConditionExpression[] } = {
        out: [hasStatus(RENTAL_STATUS.out)],
        today: [hasStatus(RENTAL_STATUS.out), { attributeName: 'duedate', conditionOperator: Operators.On.Value, value: getDay() }],
        overdue: [hasStatus(RENTAL_STATUS.out), { attributeName: 'duedate', conditionOperator: Operators.OnOrBefore.Value, value: getDay(-1) }],
        upcoming: [hasStatus(RENTAL_STATUS.reserved)],
    }
    if (conditions[viewId]) {
        provider.setFiltering({ filterOperator: Type.And.Value, conditions: conditions[viewId] })
    }
    provider.setSorting([viewId === 'all' ? { name: 'startdate', sortDirection: 1 } : { name: viewId === 'upcoming' ? 'startdate' : 'duedate', sortDirection: 0 }])
    //the search looks into the site too, but only in columns of the view
    return { columns: [...(VIEW_COLUMNS[viewId] ?? DEFAULT_VIEW_COLUMNS).map(name => ({ name })), { name: 'site', isHidden: true }] }
}

const RentalsRibbon = (props: { onNew: () => void; onReturn: (records: IRecord[]) => Promise<void> }) => {
    const provider = useDataProvider()
    const labels = useAppLabels()

    const onLoad = (): IRibbonCommand[] => {
        const records = provider.getSelectedRecordIds().flatMap(id => provider.getRecordsMap()[id] ?? []).filter(isOut)
        return [
            { id: 'new', label: labels.get('rentals.new'), icon: { name: 'Add' }, onExecute: props.onNew },
            {
                id: 'return',
                label: records.length > 1 ? labels.get('rentals.returnMany', { count: records.length }) : labels.get('rentals.return'),
                icon: { name: 'ReturnToSession' },
                disabled: records.length === 0,
                onExecute: () => props.onReturn(records),
            },
        ]
    }
    return <DatasetControl.Ribbon onLoad={onLoad} />
}

const getEmptyText = (labels: AppLabels, viewId?: string): string => {
    switch (viewId) {
        case 'out': return labels.get('rentals.emptyOut')
        case 'today': return labels.get('rentals.emptyToday')
        case 'overdue': return labels.get('rentals.emptyOverdue')
        case 'upcoming': return labels.get('rentals.emptyUpcoming')
        default: return labels.get('rentals.emptyAll')
    }
}

const RentalsBody = (props: React.ComponentProps<typeof RentalsGrid>) => {
    const labels = useAppLabels()
    const viewId = useDatasetControl().getViewId()
    return <ListWording empty={getEmptyText(labels, viewId)}><RentalsGrid {...props} /></ListWording>
}

export const RentalsPage = () => {
    const labels = useAppLabels()
    const { formatting } = usePcfContext()
    const { settings } = useSettings()
    const controlRef = React.useRef<IDatasetControl>()
    const [opened, setOpened] = React.useState<{ rental?: { id: string; number: string } }>()

    const loadRows = async () => (await api.getRentals()).map(toRentalRow)

    const onLoad = async (): Promise<IDatasetControlViewsStore> => ({
        provider: createListProvider({ rows: await loadRows(), columns: getRentalColumns(labels), metadata: RENTAL_METADATA, formatting, pageSize: 50 }),
        getViews: async () => getViews(labels),
        getView,
    })

    const onReturn = async (records: IRecord[]) => {
        const control = controlRef.current
        const numbers = records.map(record => record.getValue('number')).join(', ')
        await control?.execute(async () => {
            await api.returnRentals(records.map(record => record.getRecordId()))
            await showRows(control, await loadRows())
            control.notifications.add({
                id: 'returned', level: 'SUCCESS', text: escapeHtml(labels.get('rentals.returned', { numbers })), onDismiss: () => control.notifications.remove('returned'),
            })
        }, { error: { title: labels.get('rentals.returnFailed'), rethrow: false } })
    }

    const onSaved = async () => {
        setOpened(undefined)
        await showRows(controlRef.current, await loadRows())
    }

    return <ListWording search={labels.get('rentals.search')}>
        <DatasetControl.Root stateKey={`rentals-${settings.language}`} onLoad={onLoad} height='100%' onSetup={control => { controlRef.current = control }}>
            <DatasetControl.Header>
                <DatasetControl.Header.Start><DatasetControl.ViewSwitcher /></DatasetControl.Header.Start>
                <DatasetControl.Header.End>
                    <RentalsRibbon onNew={() => setOpened({})} onReturn={onReturn} />
                    <DatasetControl.EditColumns />
                    <DatasetControl.QuickFind />
                </DatasetControl.Header.End>
            </DatasetControl.Header>
            <DatasetControl.Notifications />
            <DatasetControl.Body><RentalsBody onOpen={rental => setOpened({ rental })} onReturn={onReturn} /></DatasetControl.Body>
            <DatasetControl.Footer>
                <DatasetControl.Footer.Start><DatasetControl.PageSizeSwitcher /></DatasetControl.Footer.Start>
                <DatasetControl.Footer.End><DatasetControl.Pagination /></DatasetControl.Footer.End>
            </DatasetControl.Footer>
        </DatasetControl.Root>
        {opened && <RentalPanel rental={opened.rental} onClose={() => setOpened(undefined)} onSaved={onSaved} />}
    </ListWording>
}
