import { MemoryTaskStore, type IMemoryTaskStoreParameters, type ITaskChanges, type ITaskCreateParameters } from '@talxis/frontend'
import type { IRecord, IRecordSaveOperationResult } from '@talxis/frontend/data'
import { addDays, getDay, getDaysBetween, toDay } from '../../data/days'
import { JOB_KIND } from '../../data/types'
import { getMachineId, getParentId, getStoredDay, getSubtasks, rollUpJobs, workshopTasks } from '../../data/workshop'

export interface IOpenedJob {
    task: IRecord
    onClose: () => void
}

interface IJobStoreHandlers {
    onOpen: (job: IOpenedJob) => void
    onOpenMachine: (machineId: string) => void
    endBeforeStartMessage: string
}

/** The jobs in memory, with the rules a server would have: a job follows its tasks, and moves them. */
export class JobStore extends MemoryTaskStore {
    private _handlers: IJobStoreHandlers
    private _changedIds = new Set<string>()

    constructor(parameters: IMemoryTaskStoreParameters, handlers: IJobStoreHandlers) {
        super(parameters)
        this._handlers = handlers
    }

    async createTask(parameters: ITaskCreateParameters) {
        const result = await super.createTask(parameters)
        const taskId = result?.record.taskid
        const row = taskId && workshopTasks.getRow(taskId)
        if (!row) {
            return result
        }
        const parentId = getParentId(row)
        const parent = parentId ? workshopTasks.getRow(parentId) : undefined
        const start = getStoredDay(row.start) ?? getStoredDay(parent?.due) ?? getDay()
        workshopTasks.update(taskId, {
            statecode: 0, done: 0, start, due: getStoredDay(row.due) ?? start,
            machine: parent?.machine ?? null, kind: parent?.kind ?? JOB_KIND.service, mechanic: parent?.mechanic ?? null, notes: null,
        })
        return { ...result, record: { ...row, ...workshopTasks.getRow(taskId) } }
    }

    async saveTask(task: IRecord): Promise<IRecordSaveOperationResult> {
        const recordId = task.getRecordId()
        const start = toDay(task.getValue('start'))
        const due = toDay(task.getValue('due'))
        if (start && due && due < start) {
            return { recordId, success: false, fields: ['due'], errors: [{ message: this._handlers.endBeforeStartMessage, fieldName: 'due' }] }
        }
        const stored = workshopTasks.getRow(recordId)
        const storedStart = getStoredDay(stored?.start)
        const storedMachineId = stored && getMachineId(stored)
        const result = await super.saveTask(task)
        const saved = workshopTasks.getRow(recordId)
        if (result.success && saved) {
            this._updateSubtasks(recordId, subtask => ({
                ...(start && storedStart && start !== storedStart && {
                    start: subtask.start && addDays(getStoredDay(subtask.start)!, getDaysBetween(storedStart, start)),
                    due: subtask.due && addDays(getStoredDay(subtask.due)!, getDaysBetween(storedStart, start)),
                }),
                ...(getMachineId(saved) !== storedMachineId && { machine: task.getValue('machine') }),
            }))
        }
        return result
    }

    async synchronize(): Promise<ITaskChanges> {
        const changedIds = new Set([...this._changedIds, ...rollUpJobs()])
        this._changedIds.clear()
        return { updatedRecords: workshopTasks.getRows(row => changedIds.has(row.taskid)) }
    }

    async openTasks([taskId]: string[]) {
        const task = this._parameters.taskRuntime.getProvider().getRecordsMap()[taskId]
        await new Promise<void>(resolve => this._handlers.onOpen({ task, onClose: resolve }))
        //a closed form leaves no unsaved values in the grid
        task.clearChanges()
        return null
    }

    async openRelatedRecord(reference: ComponentFramework.EntityReference) {
        this._handlers.onOpenMachine(reference.id.guid)
    }

    private _updateSubtasks(taskId: string, getChanges: (subtask: ReturnType<typeof getSubtasks>[number]) => object) {
        for (const subtask of getSubtasks(taskId)) {
            const changes = getChanges(subtask)
            if (Object.keys(changes).length > 0) {
                workshopTasks.update(subtask.taskid, changes)
                this._changedIds.add(subtask.taskid)
                this._updateSubtasks(subtask.taskid, getChanges)
            }
        }
    }
}
