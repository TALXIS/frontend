import { getChargedDays, getDay } from './days'
import { createRentals, CUSTOMERS, MACHINES } from './seed'
import {
    AVAILABILITY, CONDITION, RENTAL_STATUS,
    type Draft, type ICustomer, type ICustomerDetails, type IMachine, type IMachineDetails, type IRental, type IRentalDetails,
} from './types'
import { getNextService, isInWorkshop, renameMachineInWorkshop } from './workshop'

let customers: ICustomer[] = CUSTOMERS
let machines: IMachine[] = MACHINES
let rentals: IRental[] = createRentals()

/** `conflict` is the rental that already has the machine on those days. */
export type SaveRentalResult = { success: true; data: IRental } | { success: false; conflict: IRental }

const isOut = (rental: IRental) => rental.status === RENTAL_STATUS.out
const isOccupying = (rental: Pick<IRental, 'status'>) => rental.status === RENTAL_STATUS.out || rental.status === RENTAL_STATUS.reserved

const describeRental = (rental: IRental): IRentalDetails => ({
    ...rental,
    customerName: customers.find(({ id }) => id === rental.customerId)?.name ?? '',
    machineName: machines.find(({ id }) => id === rental.machineId)?.name ?? '',
    total: rental.dailyRate * getChargedDays(rental.start, rental.due),
})

const getAvailability = (machine: IMachine): number => {
    if (rentals.some(rental => rental.machineId === machine.id && isOut(rental))) {
        return AVAILABILITY.rented
    }
    if (isInWorkshop(machine.id)) {
        return AVAILABILITY.workshop
    }
    return machine.condition === CONDITION.broken ? AVAILABILITY.unavailable : AVAILABILITY.available
}

const describeMachine = (machine: IMachine): IMachineDetails => ({ ...machine, availability: getAvailability(machine), nextService: getNextService(machine.id) })

const describeCustomer = (customer: ICustomer): ICustomerDetails => {
    const open = rentals.filter(rental => rental.customerId === customer.id && isOut(rental))
    return { ...customer, openRentals: open.length, overdueRentals: open.filter(({ due }) => due < getDay()).length }
}

const find = <T extends { id: string }>(items: T[], id: string): T => {
    const item = items.find(candidate => candidate.id === id)
    if (!item) {
        throw new Error('The record was not found.')
    }
    return item
}

const put = <T extends { id: string }>(items: T[], item: T): T[] => items.some(({ id }) => id === item.id) ? items.map(other => other.id === item.id ? item : other) : [...items, item]

//an overdue machine is not back yet
const getLastDay = (rental: Pick<IRental, 'status' | 'due'>) => rental.status === RENTAL_STATUS.out && rental.due < getDay() ? getDay() : rental.due

export const api = {
    getRentals: async (customerId?: string): Promise<IRentalDetails[]> => rentals.filter(rental => !customerId || rental.customerId === customerId).map(describeRental),
    getRental: async (id: string): Promise<IRentalDetails> => describeRental(find(rentals, id)),
    saveRental: async (draft: Draft<IRental, 'number'>): Promise<SaveRentalResult> => {
        const conflict = isOccupying(draft) && rentals.find(other => other.id !== draft.id && other.machineId === draft.machineId && isOccupying(other)
            && draft.start <= getLastDay(other) && getLastDay(draft) >= other.start)
        if (conflict) {
            return { success: false, conflict }
        }
        const rental: IRental = {
            ...draft,
            id: draft.id ?? `r${rentals.length + 1}`,
            number: draft.id ? find(rentals, draft.id).number : `R-${1041 + rentals.length}`,
            returned: draft.status === RENTAL_STATUS.returned ? draft.returned : null,
        }
        rentals = put(rentals, rental)
        return { success: true, data: rental }
    },
    returnRentals: async (ids: string[]): Promise<void> => {
        rentals = rentals.map(rental => ids.includes(rental.id) && isOut(rental) ? { ...rental, status: RENTAL_STATUS.returned, returned: getDay() } : rental)
    },

    getMachines: async (): Promise<IMachineDetails[]> => machines.map(describeMachine),
    getMachine: async (id: string): Promise<IMachineDetails> => describeMachine(find(machines, id)),
    saveMachine: async (draft: Draft<IMachine, 'code'>): Promise<IMachine> => {
        const machine: IMachine = {
            ...draft,
            id: draft.id ?? `m${machines.length + 1}`,
            code: draft.id ? find(machines, draft.id).code : `TY-${String(machines.length + 1).padStart(3, '0')}`,
        }
        machines = put(machines, machine)
        renameMachineInWorkshop(machine.id, machine.name)
        return machine
    },
    updateMachine: async (id: string, changes: Partial<IMachine>): Promise<void> => {
        await api.saveMachine({ ...find(machines, id), ...changes })
    },

    getCustomers: async (): Promise<ICustomerDetails[]> => customers.map(describeCustomer),
    getCustomer: async (id: string): Promise<ICustomerDetails> => describeCustomer(find(customers, id)),
    saveCustomer: async (draft: Draft<ICustomer>): Promise<ICustomer> => {
        const customer: ICustomer = { ...draft, id: draft.id ?? `c${customers.length + 1}` }
        customers = put(customers, customer)
        return customer
    },
}
