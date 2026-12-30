import React from 'react'
import {
    createEditingModule, createFilteringModule, createSortingModule, DatasetControl, Grid, useDatasetControl, usePcfContext,
    type IDatasetControl, type IDatasetControlViewDefinition, type IDatasetControlViewsStore, type IGrid, type IRibbonCommand,
} from '@talxis/frontend'
import { Operators, Type, type IDataProvider, type IRecord } from '@talxis/frontend/data'
import { ListWording } from '../../components/ListWording'
import { escapeHtml, redrawAfterLoad, showRows } from '../../components/lists'
import { api } from '../../data/api'
import { getMachineColumns, MACHINE_METADATA } from '../../data/columns'
import { createMachinesProvider, toMachineRow } from '../../data/providers'
import { createMachineRules } from '../../data/rules'
import { CONDITION } from '../../data/types'
import { useAppLabels } from '../../labels'
import { useRowHeight, useSettings } from '../../settings'
import { useLeaveGuard, useNavigation } from '../../shell/navigation'
import { ConditionBoard } from './ConditionBoard'
import { MachinePanel } from './MachinePanel'

interface IMachineViewData {
    ui: 'grid' | 'board'
}

const COLUMN_NAMES = ['code', 'name', 'category', 'condition', 'availability', 'branch', 'dailyrate', 'nextservice', 'purchased', 'notes']
const GRID_MODULES = [createEditingModule({ enableAutoSave: true }), createSortingModule(), createFilteringModule()]

const getView = async (viewId: string, provider: IDataProvider): Promise<IDatasetControlViewDefinition<IMachineViewData>> => {
    provider.setSorting([{ name: 'code', sortDirection: 0 }])
    if (viewId === 'attention') {
        provider.setFiltering({
            filterOperator: Type.And.Value,
            conditions: [{ attributeName: 'condition', conditionOperator: Operators.In.Value, value: [String(CONDITION.needsService), String(CONDITION.broken)] }],
        })
    }
    return { columns: COLUMN_NAMES.map(name => ({ name })), data: { ui: viewId === 'board' ? 'board' : 'grid' } }
}

//the icon in the row scrolls away with it
const reportRefusedSaves = (control: IDatasetControl) => control.services.observe('provider', provider => {
    const getId = (recordId: string) => `save-${recordId}`
    provider.addEventListener('onAfterRecordSaved', ({ recordId, success, errors = [] }) => {
        control.notifications.remove(getId(recordId))
        if (!success) {
            const name = provider.getRecordsMap()[recordId]?.getNamedReference().name ?? ''
            control.notifications.add({ id: getId(recordId), level: 'ERROR', text: escapeHtml(`${name}: ${errors.map(error => error.message).join(' ')}`) })
        }
    })
    provider.addEventListener('onRecordColumnValueChanged', record => {
        if (!record.isDirty()) {
            control.notifications.remove(getId(record.getRecordId()))
        }
    })
})

interface IMachinesProps {
    onOpen: (record: IRecord) => void
    onNew: () => void
}

const Machines = (props: IMachinesProps) => {
    const labels = useAppLabels()
    const rowHeight = useRowHeight()
    const isBoard = useDatasetControl<IMachineViewData>().getView()?.data?.ui === 'board'
    const propsRef = React.useRef(props)
    propsRef.current = props

    const loadCommands = (): IRibbonCommand[] => [{ id: 'new', label: labels.get('machines.new'), icon: { name: 'Add' }, onExecute: () => propsRef.current.onNew() }]

    const onGridSetup = (grid: IGrid) => {
        redrawAfterLoad(grid)
        grid.provider.addEventListener('onAfterRecordSaved', ({ recordId }) => grid.cells.render({ recordIds: [recordId] }))
        grid.hooks.openRecord.add(request => {
            request.isHandled = true
            propsRef.current.onOpen(request.record)
        })
    }

    return <>
        <DatasetControl.Header>
            <DatasetControl.Header.Start><DatasetControl.ViewSwitcher /></DatasetControl.Header.Start>
            <DatasetControl.Header.End>
                <DatasetControl.Ribbon onLoad={loadCommands} enableSave={false} enableDiscard={false} />
                {!isBoard && <DatasetControl.EditColumns />}
                <DatasetControl.QuickFind />
            </DatasetControl.Header.End>
        </DatasetControl.Header>
        <DatasetControl.Notifications />
        <DatasetControl.Body>
            {isBoard
                ? <DatasetControl.EmptyState><ConditionBoard onOpen={props.onOpen} /></DatasetControl.EmptyState>
                : <Grid.ClientSide enableOptionSetColors rowHeight={rowHeight} stateKey='grid' modules={GRID_MODULES} onSetup={onGridSetup} />}
        </DatasetControl.Body>
    </>
}

export const MachinesPage = () => {
    const labels = useAppLabels()
    const { formatting } = usePcfContext()
    const { settings } = useSettings()
    const { targetId } = useNavigation()
    const controlRef = React.useRef<IDatasetControl<IMachineViewData>>()
    const searchedIdRef = React.useRef(targetId)
    const [opened, setOpened] = React.useState<{ machine?: { id: string; name: string } }>()
    useLeaveGuard(() => !!controlRef.current?.services.find('provider')?.isDirty())

    const loadRows = async () => (await api.getMachines()).map(toMachineRow)

    const onLoad = async (): Promise<IDatasetControlViewsStore<IMachineViewData>> => {
        const provider = createMachinesProvider({ rows: await loadRows(), columns: getMachineColumns(labels), metadata: MACHINE_METADATA, formatting })
        provider.addEventListener('onRecordLoaded', createMachineRules(labels))
        const lists = { id: 'lists', name: labels.get('machines.groupLists') }
        return {
            provider,
            getViews: async () => [
                { id: 'all', name: labels.get('machines.viewAll'), group: lists, default: true },
                { id: 'attention', name: labels.get('machines.viewAttention'), group: lists },
                { id: 'board', name: labels.get('machines.viewBoard'), group: { id: 'boards', name: labels.get('machines.groupBoards') } },
            ],
            getView,
        }
    }

    const onSetup = (control: IDatasetControl<IMachineViewData>) => {
        controlRef.current = control
        reportRefusedSaves(control)
    }

    //opened from a rental or a job: only that machine shows
    const onReady = async (control: IDatasetControl<IMachineViewData>) => {
        const id = searchedIdRef.current
        searchedIdRef.current = undefined
        if (id) {
            control.quickFind.setQuery((await api.getMachine(id)).code)
            await control.quickFind.search()
        }
    }

    const onSaved = async () => {
        setOpened(undefined)
        await showRows(controlRef.current, await loadRows())
    }

    return <ListWording search={labels.get('machines.search')} empty={labels.get('machines.empty')}>
        <DatasetControl.Root stateKey={targetId ? undefined : `machines-${settings.language}`} onLoad={onLoad} height='100%' onSetup={onSetup} onReady={onReady}>
            <Machines onNew={() => setOpened({})} onOpen={record => setOpened({ machine: { id: record.getRecordId(), name: record.getValue('name') } })} />
        </DatasetControl.Root>
        {opened && <MachinePanel machine={opened.machine} onClose={() => setOpened(undefined)} onSaved={onSaved} />}
    </ListWording>
}
