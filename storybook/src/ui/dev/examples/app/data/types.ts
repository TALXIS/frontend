export const RENTAL_STATUS = { reserved: 1, out: 2, returned: 3, cancelled: 4 } as const
export const CONDITION = { good: 1, worn: 2, needsService: 3, broken: 4 } as const
export const AVAILABILITY = { available: 1, rented: 2, workshop: 3, unavailable: 4 } as const
export const JOB_KIND = { service: 1, repair: 2, inspection: 3 } as const

export interface IRental {
    id: string
    number: string
    customerId: string
    machineId: string
    status: number
    branch: number
    start: string
    due: string
    returned: string | null
    dailyRate: number
    deposit: number
    isDelivered: boolean
    site: string | null
    notes: string | null
}

export interface IMachine {
    id: string
    code: string
    name: string
    category: number
    branch: number
    condition: number
    dailyRate: number
    purchased: string | null
    notes: string | null
}

export interface ICustomer {
    id: string
    name: string
    segment: number
    contact: string
    phone: string
    email: string | null
    city: string | null
    since: string | null
    notes: string | null
}

export interface IRentalDetails extends IRental {
    customerName: string
    machineName: string
    total: number
}

export interface IMachineDetails extends IMachine {
    availability: number
    nextService: string | null
}

export interface ICustomerDetails extends ICustomer {
    openRentals: number
    overdueRentals: number
}

/** A record as the user filled it in; without an id it is new. */
export type Draft<T extends { id: string }, Generated extends keyof T = never> = Omit<T, 'id' | Generated> & { id?: string }
