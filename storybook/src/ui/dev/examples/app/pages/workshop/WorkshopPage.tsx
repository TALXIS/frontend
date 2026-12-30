import React from 'react'
import {
    createBarDraggingModule, createFilteringModule, createLibraryModule, createLinksModule, createMarkersModule, createMemoryDependenciesModule, createNonWorkingDaysModule,
    createRowSelectionModule, createTaskDraggingModule, createTaskEditingModule, createTaskSelectionModule, createTaskTooltipModule,
    DatasetControl, TaskGantt, TaskGrid, useCompact,
    type IDatasetControl, type IGrid, type ITaskGridLoadResult, type ITaskRuntime, type ITaskViewData,
} from '@talxis/frontend'
import { ListWording } from '../../components/ListWording'
import { getTaskColumns, TASK_METADATA } from '../../data/columns'
import { getSubtasks, workshopDependencies, workshopTasks } from '../../data/workshop'
import { useAppLabels } from '../../labels'
import { useRowHeight, useSettings } from '../../settings'
import { useLeaveGuard, useNavigation } from '../../shell/navigation'
import { JobPanel } from './JobPanel'
import { JobStore, type IOpenedJob } from './job-store'
import { kindColorsModule } from './kind-colors'

const FIELD_MAPPING = { parentId: 'parentid', subject: 'subject', stackRank: 'stackrank', startDate: 'start', endDate: 'due', percentComplete: 'done' }
const ROLLED_UP_COLUMNS = ['start', 'due', 'done']

const CONTROL_MODULES = [createTaskDraggingModule(), createMemoryDependenciesModule({ dependencies: workshopDependencies })]
const GRID_MODULES = [createTaskEditingModule(), createRowSelectionModule({ mode: 'multiple' }), createFilteringModule()]
const GANTT_MODULES = [
    createLibraryModule(), createBarDraggingModule(), createTaskSelectionModule(), createTaskTooltipModule({ statusColumnName: 'kind' }),
    createLinksModule(), createMarkersModule(), createNonWorkingDaysModule({ enableDropOnNonWorkingDays: true }), kindColorsModule,
]

const lockRolledUpCells = (grid: IGrid) => grid.modules.observe('editing', editing => editing.locks.hooks.cell.add((result, { record, columnName }) => {
    if (ROLLED_UP_COLUMNS.includes(columnName) && getSubtasks(record.getRecordId()).length > 0) {
        result.isLocked = true
    }
}))

export const WorkshopPage = () => {
    const labels = useAppLabels()
    const isCompact = useCompact()
    const rowHeight = useRowHeight()
    const { settings } = useSettings()
    const { goTo } = useNavigation()
    const controlRef = React.useRef<IDatasetControl<ITaskViewData>>()
    const [job, setJob] = React.useState<IOpenedJob>()
    useLeaveGuard(() => !!controlRef.current?.services.find('provider')?.isDirty())

    const onLoad = (taskRuntime: ITaskRuntime): ITaskGridLoadResult => ({
        store: new JobStore({ taskRuntime, tasks: workshopTasks, metadata: TASK_METADATA, columns: getTaskColumns(labels, isCompact ? 170 : 260) }, {
            onOpen: setJob,
            onOpenMachine: machineId => { goTo('machines', machineId) },
            endBeforeStartMessage: labels.get('workshop.endBeforeStart'),
        }),
        fieldMapping: FIELD_MAPPING,
        hoursPerDay: 8,
    })

    return <ListWording search={labels.get('workshop.search')} empty={labels.get('workshop.empty')}>
        <TaskGrid.DatasetControl stateKey={`workshop-${settings.language}`} onLoad={onLoad} onSetup={control => { controlRef.current = control }} modules={CONTROL_MODULES}
            enableCreation enableEditing enableDeletion height='100%'>
            <DatasetControl.Header>
                <DatasetControl.Header.Start>{!isCompact && <TaskGantt.ZoomSlider />}</DatasetControl.Header.Start>
                <DatasetControl.Header.End>
                    <TaskGrid.DatasetControl.Ribbon />
                    <TaskGrid.DatasetControl.Settings />
                    <DatasetControl.QuickFind />
                </DatasetControl.Header.End>
            </DatasetControl.Header>
            <DatasetControl.Notifications />
            <DatasetControl.Body>
                <TaskGantt.Split stateKey='split' defaultGanttSize={isCompact ? 30 : 55}>
                    <TaskGrid.Root stateKey='grid' rowHeight={rowHeight} defaultExpandedLevel={0} modules={GRID_MODULES} onSetup={lockRolledUpCells} />
                    <TaskGantt.Root stateKey='gantt' modules={GANTT_MODULES} />
                </TaskGantt.Split>
            </DatasetControl.Body>
        </TaskGrid.DatasetControl>
        {job && <JobPanel job={job} onDismiss={() => setJob(undefined)} />}
    </ListWording>
}
