import { MemoryTable, StackRank, type ITaskDependency } from '@talxis/frontend'
import type { IRawRecord } from '@talxis/frontend/data'
import dayjs from 'dayjs'
import { DAY_FORMAT, getDay } from './days'
import { JOBS, MACHINES } from './seed'

const createRows = (): IRawRecord[] => {
    const rows: IRawRecord[] = []
    let jobRank: string | undefined
    for (const job of JOBS) {
        const machine = [{ entityType: 'machine', id: job.machineId, name: MACHINES.find(({ id }) => id === job.machineId)!.name }]
        jobRank = StackRank.between(jobRank)
        rows.push({ taskid: job.id, subject: job.subject, parentid: null, stackrank: jobRank, statecode: 0, machine, kind: job.kind, mechanic: job.mechanic, start: null, due: null, done: 0, notes: null })
        let taskRank: string | undefined
        job.tasks.forEach(([subject, start, due, done, mechanic], index) => {
            taskRank = StackRank.between(taskRank)
            rows.push({
                taskid: `${job.id}-${index + 1}`, subject, parentid: [{ id: { guid: job.id }, etn: 'task', name: job.subject }], stackrank: taskRank, statecode: 0,
                machine, kind: job.kind, mechanic: mechanic ?? job.mechanic, start: getDay(start), due: getDay(due), done, notes: null,
            })
        })
    }
    return rows
}

const createDependencies = (): ITaskDependency[] => JOBS.flatMap(job => job.tasks.slice(1).map((_task, index) => ({
    id: `d-${job.id}-${index + 1}`,
    predecessorTaskId: `${job.id}-${index + 1}`,
    successorTaskId: `${job.id}-${index + 2}`,
    type: 'finishToStart' as const,
})))

export const workshopTasks = new MemoryTable<IRawRecord>({ idKey: 'taskid', rows: createRows() })
export const workshopDependencies = new MemoryTable<ITaskDependency>({ idKey: 'id', rows: createDependencies() })

//a saved lookup can be under the second key
export const getParentId = (row: IRawRecord): string | undefined => row.parentid?.[0]?.id?.guid ?? row._parentid_value ?? undefined

export const getMachineId = (row: IRawRecord): string | undefined => {
    const id = row.machine?.[0]?.id
    return id?.guid ?? id ?? row._machine_value ?? undefined
}

export const getStoredDay = (value: unknown): string | null => value instanceof Date || typeof value === 'string' ? dayjs(value).format(DAY_FORMAT) : null

export const getSubtasks = (taskId: string): IRawRecord[] => workshopTasks.getRows(row => getParentId(row) === taskId)

/** Gives each job the dates and progress of its tasks and returns the ids that changed. */
export const rollUpJobs = (): string[] => {
    const changedIds: string[] = []
    const rollUp = (task: IRawRecord): IRawRecord => {
        const subtasks = getSubtasks(task.taskid).map(rollUp)
        if (subtasks.length === 0) {
            return task
        }
        const starts = subtasks.flatMap(subtask => getStoredDay(subtask.start) ?? []).sort()
        const dues = subtasks.flatMap(subtask => getStoredDay(subtask.due) ?? []).sort()
        const values = {
            start: starts[0] ?? null,
            due: dues[dues.length - 1] ?? null,
            done: Math.round(subtasks.reduce((sum, subtask) => sum + Number(subtask.done ?? 0), 0) / subtasks.length),
        }
        if (values.start !== getStoredDay(task.start) || values.due !== getStoredDay(task.due) || values.done !== Number(task.done)) {
            workshopTasks.update(task.taskid, values)
            changedIds.push(task.taskid)
        }
        return { ...task, ...values }
    }
    workshopTasks.getRows(row => !getParentId(row)).forEach(rollUp)
    return changedIds
}

rollUpJobs()

const isPlanned = (row: IRawRecord, machineId: string) => getMachineId(row) === machineId && Number(row.done ?? 0) < 100

export const isInWorkshop = (machineId: string): boolean => {
    const today = getDay()
    return workshopTasks.getRows(row => isPlanned(row, machineId) && !getParentId(row)).some(row => {
        const start = getStoredDay(row.start)
        const due = getStoredDay(row.due)
        return !!start && !!due && start <= today && due >= today
    })
}

export const getNextService = (machineId: string): string | null => workshopTasks
    .getRows(row => isPlanned(row, machineId) && !getParentId(row))
    .flatMap(row => (getStoredDay(row.due) ?? '') >= getDay() ? getStoredDay(row.start) ?? [] : [])
    .sort()[0] ?? null

export const renameMachineInWorkshop = (machineId: string, name: string) => workshopTasks
    .getRows(row => getMachineId(row) === machineId)
    .forEach(row => workshopTasks.update(row.taskid, { machine: [{ entityType: 'machine', id: machineId, name }] }))
