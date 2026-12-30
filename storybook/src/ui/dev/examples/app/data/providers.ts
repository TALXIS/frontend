import {
    MemoryDataProvider,
    type IColumn, type IDataProvider, type IRawRecord, type IRecord, type IRecordSaveOperationResult,
} from '@talxis/frontend/data'
import type { usePcfContext } from '@talxis/frontend'
import { api } from './api'
import { toDay } from './days'
import type { IMachine, IMachineDetails, ICustomer, ICustomerDetails, IRental, IRentalDetails, Draft } from './types'

export const CURRENCY = '€'

export type Formatting = ReturnType<typeof usePcfContext>['formatting']

type MemoryParameters = ConstructorParameters<typeof MemoryDataProvider>[0]

/** Rows of the API in memory: one currency, and a search that looks inside the text. */
export class ToolyardProvider extends MemoryDataProvider {
    public getRecordCurrencySymbol() {
        return CURRENCY
    }

    public getDataSync(...args: Parameters<MemoryDataProvider['getDataSync']>) {
        const query = this.getSearchQuery()
        //only while filtering: the search box shows this text
        this.setSearchQuery(query && !query.startsWith('*') ? `*${query}` : query)
        try {
            return super.getDataSync(...args)
        }
        finally {
            this.setSearchQuery(query)
        }
    }
}

export interface IListParameters {
    rows: IRawRecord[]
    columns: IColumn[]
    metadata: MemoryParameters['metadata']
    formatting: Formatting
    pageSize?: number
}

/** A list whose views pick their columns from `columns`. */
const offerColumns = <T extends IDataProvider>(provider: T, offered: IColumn[]): T => {
    //the provider numbers the columns it is given
    provider.hooks.availableColumns.add(columns => { columns.push(...offered.map(column => ({ ...column }))) })
    return provider
}

export const createListProvider = ({ rows, columns, metadata, formatting, pageSize }: IListParameters): ToolyardProvider =>
    offerColumns(new ToolyardProvider({ dataSource: rows, metadata, formatting, pageSize }), columns)

/** The machines as an editable list; each save sends what the user changed. */
class MachinesProvider extends ToolyardProvider {
    public readonly savedRows = new Map<string, IRawRecord>()

    public async onRecordSave(record: IRecord): Promise<IRecordSaveOperationResult> {
        const recordId = record.getRecordId()
        const changed = record.getFields().filter(field => field.isDirty()).map(field => field.getColumn().name)
        const machine = readMachine(record)
        const changes: Partial<IMachine> = {}
        if (changed.includes('name')) changes.name = machine.name
        if (changed.includes('category')) changes.category = machine.category
        if (changed.includes('condition')) changes.condition = machine.condition
        if (changed.includes('branch')) changes.branch = machine.branch
        if (changed.includes('dailyrate')) changes.dailyRate = machine.dailyRate
        if (changed.includes('purchased')) changes.purchased = machine.purchased
        if (changed.includes('notes')) changes.notes = machine.notes
        await api.updateMachine(recordId, changes)
        this.savedRows.set(recordId, toMachineRow(await api.getMachine(recordId)))
        return super.onRecordSave(record)
    }
}

export const createMachinesProvider = ({ rows, columns, metadata, formatting }: IListParameters) => {
    const provider = new MachinesProvider({ dataSource: rows, metadata, formatting })
    //the API works the availability out from the condition; first, so that the views draw it
    provider.addEventListener('onAfterRecordSaved', ({ recordId, success }) => {
        const record = provider.getRecordsMap()[recordId]
        const row = provider.savedRows.get(recordId)
        if (success && record && row && !record.isDirty()) {
            record.setRawData({ ...record.getRawData(), ...row })
        }
    })
    return offerColumns(provider, columns)
}

/** Answers with the reason of a refusal, or nothing when the record was saved. */
export type SaveRecord = (record: IRecord) => Promise<string | undefined>

class SingleRecordProvider extends ToolyardProvider {
    public saveRecord?: SaveRecord

    public async onRecordSave(record: IRecord): Promise<IRecordSaveOperationResult> {
        const refusal = await this.saveRecord?.(record)
        return refusal
            ? { recordId: record.getRecordId(), success: false, fields: [], errors: [{ message: refusal }] }
            : super.onRecordSave(record)
    }
}

interface IFormRecordParameters extends Omit<IListParameters, 'rows' | 'pageSize'> {
    row: IRawRecord
    save: SaveRecord
    addRules?: (record: IRecord) => void
}

/** One record for a form, in the culture the user has now. */
export const createFormRecord = async ({ row, columns, metadata, formatting, save, addRules }: IFormRecordParameters): Promise<IRecord> => {
    const provider = new SingleRecordProvider({ dataSource: [row], columns, metadata, formatting })
    provider.saveRecord = save
    if (addRules) {
        provider.addEventListener('onRecordLoaded', addRules)
    }
    await provider.refresh()
    return provider.getRecords()[0]
}

export const toRentalRow = (rental: IRentalDetails): IRawRecord => ({
    rentalid: rental.id,
    number: rental.number,
    customer: [{ entityType: 'customer', id: rental.customerId, name: rental.customerName }],
    machine: [{ entityType: 'machine', id: rental.machineId, name: rental.machineName }],
    status: rental.status,
    startdate: rental.start,
    duedate: rental.due,
    returneddate: rental.returned,
    branch: rental.branch,
    dailyrate: rental.dailyRate,
    deposit: rental.deposit,
    total: rental.total,
    isdelivered: rental.isDelivered,
    site: rental.site,
    notes: rental.notes,
})

export const readRental = (record: IRecord): Draft<IRental, 'number'> => ({
    customerId: record.getValue('customer')[0].id.guid,
    machineId: record.getValue('machine')[0].id.guid,
    status: Number(record.getValue('status')),
    start: toDay(record.getValue('startdate'))!,
    due: toDay(record.getValue('duedate'))!,
    returned: toDay(record.getValue('returneddate')),
    branch: Number(record.getValue('branch')),
    dailyRate: Number(record.getValue('dailyrate')),
    deposit: Number(record.getValue('deposit') ?? 0),
    isDelivered: record.getValue('isdelivered') === '1',
    site: record.getValue('site') || null,
    notes: record.getValue('notes') || null,
})

export const toMachineRow = (machine: IMachineDetails): IRawRecord => ({
    machineid: machine.id,
    code: machine.code,
    name: machine.name,
    category: machine.category,
    condition: machine.condition,
    availability: machine.availability,
    branch: machine.branch,
    dailyrate: machine.dailyRate,
    nextservice: machine.nextService,
    purchased: machine.purchased,
    notes: machine.notes,
})

export const readMachine = (record: IRecord): Draft<IMachine, 'code'> => ({
    name: record.getValue('name'),
    category: Number(record.getValue('category')),
    branch: Number(record.getValue('branch')),
    condition: Number(record.getValue('condition')),
    dailyRate: Number(record.getValue('dailyrate')),
    purchased: toDay(record.getValue('purchased')),
    notes: record.getValue('notes') || null,
})

export const toCustomerRow = (customer: ICustomerDetails): IRawRecord => ({
    customerid: customer.id,
    name: customer.name,
    openrentals: customer.openRentals,
    overduerentals: customer.overdueRentals,
    segment: customer.segment,
    contact: customer.contact,
    phone: customer.phone,
    email: customer.email,
    city: customer.city,
    since: customer.since,
    notes: customer.notes,
})

export const readCustomer = (record: IRecord): Draft<ICustomer> => ({
    name: record.getValue('name'),
    segment: Number(record.getValue('segment')),
    contact: record.getValue('contact'),
    phone: record.getValue('phone'),
    email: record.getValue('email') || null,
    city: record.getValue('city') || null,
    since: toDay(record.getValue('since')),
    notes: record.getValue('notes') || null,
})
