import { CONDITION, JOB_KIND, RENTAL_STATUS, type ICustomer, type IMachine, type IRental } from './types'
import { getDay } from './days'

export const CUSTOMERS: ICustomer[] = [
    { id: 'c1', name: 'Alder & Sons Construction', segment: 1, contact: 'Martin Alder', phone: '+420 602 114 508', email: 'martin@alderconstruction.example', city: 'Brno', since: '2016-03-14', notes: 'Pays by invoice, 30 days.' },
    { id: 'c2', name: 'Bridgeway Civil', segment: 1, contact: 'Hana Prokop', phone: '+420 605 220 341', email: 'hana.prokop@bridgeway.example', city: 'Olomouc', since: '2018-09-03', notes: null },
    { id: 'c3', name: 'Northern Facades', segment: 1, contact: 'Peter Lund', phone: '+420 731 900 127', email: 'office@northernfacades.example', city: 'Ostrava', since: '2019-05-20', notes: 'Only Peter may sign for scaffolding.' },
    { id: 'c4', name: 'Kestrel Homes', segment: 1, contact: 'Ivana Kovar', phone: '+420 777 415 062', email: 'ivana@kestrelhomes.example', city: 'Brno', since: '2020-01-13', notes: null },
    { id: 'c5', name: 'Brightline Painters', segment: 2, contact: 'Oscar Bright', phone: '+420 608 334 819', email: 'oscar@brightline.example', city: 'Zlín', since: '2021-04-06', notes: null },
    { id: 'c6', name: 'Greenfield Landscaping', segment: 2, contact: 'Eva Marek', phone: '+420 724 551 203', email: 'eva@greenfield.example', city: 'Vyškov', since: '2017-06-28', notes: 'Call an hour before delivery.' },
    { id: 'c7', name: 'Stonepath Paving', segment: 2, contact: 'Daniel Rous', phone: '+420 603 780 446', email: 'daniel@stonepath.example', city: 'Prostějov', since: '2022-02-17', notes: 'Often returns late, ask for the full deposit.' },
    { id: 'c8', name: 'Harrow Concrete', segment: 1, contact: 'Lucie Hajek', phone: '+420 739 126 590', email: 'dispatch@harrowconcrete.example', city: 'Ostrava', since: '2015-10-08', notes: null },
    { id: 'c9', name: 'Tomas Vesely', segment: 3, contact: 'Tomas Vesely', phone: '+420 606 472 318', email: 'tomas.vesely@mail.example', city: 'Brno', since: '2024-08-02', notes: null },
    { id: 'c10', name: 'Riverbend Festival', segment: 3, contact: 'Klara Simon', phone: '+420 721 304 977', email: 'klara@riverbend.example', city: 'Olomouc', since: '2023-05-11', notes: 'Rents generators every summer.' },
]

export const MACHINES: IMachine[] = [
    { id: 'm1', code: 'TY-001', name: 'Rotary hammer 11 kg', category: 1, branch: 1, condition: CONDITION.good, dailyRate: 28, purchased: '2023-02-10', notes: null },
    { id: 'm2', code: 'TY-002', name: 'Core drill 250 mm with stand', category: 1, branch: 1, condition: CONDITION.worn, dailyRate: 65, purchased: '2020-06-19', notes: 'Motor brushes are near the end.' },
    { id: 'm3', code: 'TY-003', name: 'Cordless drill set 18 V', category: 1, branch: 2, condition: CONDITION.good, dailyRate: 15, purchased: '2024-04-02', notes: 'Three batteries and a charger.' },
    { id: 'm4', code: 'TY-004', name: 'Mini excavator 1.8 t', category: 2, branch: 1, condition: CONDITION.good, dailyRate: 140, purchased: '2021-03-25', notes: '30, 40 and 100 cm buckets.' },
    { id: 'm5', code: 'TY-005', name: 'Excavator 5 t', category: 2, branch: 3, condition: CONDITION.worn, dailyRate: 230, purchased: '2018-05-14', notes: null },
    { id: 'm6', code: 'TY-006', name: 'Excavator 8 t', category: 2, branch: 3, condition: CONDITION.broken, dailyRate: 310, purchased: '2017-09-30', notes: 'Boom cylinder leaks.' },
    { id: 'm7', code: 'TY-007', name: 'Scaffold tower 6 m', category: 3, branch: 2, condition: CONDITION.good, dailyRate: 32, purchased: '2022-01-20', notes: null },
    { id: 'm8', code: 'TY-008', name: 'Facade scaffolding 120 m²', category: 3, branch: 3, condition: CONDITION.good, dailyRate: 95, purchased: '2021-11-08', notes: 'Two trips to deliver.' },
    { id: 'm9', code: 'TY-009', name: 'Generator 3 kVA', category: 4, branch: 2, condition: CONDITION.good, dailyRate: 24, purchased: '2023-07-05', notes: null },
    { id: 'm10', code: 'TY-010', name: 'Generator 20 kVA', category: 4, branch: 1, condition: CONDITION.worn, dailyRate: 85, purchased: '2019-04-11', notes: null },
    { id: 'm11', code: 'TY-011', name: 'Generator 60 kVA', category: 4, branch: 3, condition: CONDITION.good, dailyRate: 160, purchased: '2022-08-16', notes: 'Trailer needs a B+E licence.' },
    { id: 'm12', code: 'TY-012', name: 'Lighting tower 8 m', category: 4, branch: 2, condition: CONDITION.needsService, dailyRate: 55, purchased: '2019-10-22', notes: null },
    { id: 'm13', code: 'TY-013', name: 'Plate compactor 140 kg', category: 5, branch: 1, condition: CONDITION.worn, dailyRate: 38, purchased: '2020-03-12', notes: null },
    { id: 'm14', code: 'TY-014', name: 'Concrete mixer 160 l', category: 5, branch: 2, condition: CONDITION.good, dailyRate: 22, purchased: '2021-07-29', notes: null },
    { id: 'm15', code: 'TY-015', name: 'Telehandler 7 m', category: 5, branch: 3, condition: CONDITION.needsService, dailyRate: 260, purchased: '2018-12-04', notes: 'Due for its 1,000 h service.' },
]

type RentalSeed = [machineId: string, customerId: string, status: number, start: number, due: number, returned: number | null, site?: string, notes?: string]

const { reserved, out, returned, cancelled } = RENTAL_STATUS

const RENTAL_SEEDS: RentalSeed[] = [
    ['m6', 'c6', returned, -45, -38, -38, 'Greenfield yard, Vyškov'],
    ['m5', 'c8', returned, -40, -28, -28, 'Harrow plant, Ostrava'],
    ['m15', 'c3', returned, -35, -21, -20, 'Mill Lane 4, Ostrava'],
    ['m4', 'c1', returned, -30, -22, -22, 'School extension, Brno'],
    ['m10', 'c2', returned, -25, -20, -18, 'Bridge 114, Olomouc', 'Two days late, charged.'],
    ['m2', 'c4', returned, -20, -15, -15],
    ['m7', 'c5', out, -20, -1, null, 'Old Town Hall, Zlín', 'Asked for one more week, not confirmed.'],
    ['m13', 'c3', returned, -18, -16, -16],
    ['m11', 'c10', cancelled, -16, -14, null, 'Festival meadow, Olomouc', 'Event was called off.'],
    ['m14', 'c5', returned, -15, -12, -13],
    ['m8', 'c3', out, -14, 21, null, 'Mill Lane 4, Ostrava'],
    ['m9', 'c7', returned, -12, -10, -10],
    ['m4', 'c3', out, -10, -2, null, 'Orchard Road 18, Ostrava', 'Left a message on Monday.'],
    ['m11', 'c1', out, -8, 4, null, 'School extension, Brno'],
    ['m2', 'c2', out, -6, 1, null],
    ['m13', 'c7', out, -5, -4, null],
    ['m5', 'c4', out, -4, 10, null, 'Kestrel Park, plot 7, Brno'],
    ['m1', 'c1', out, -3, 0, null],
    ['m10', 'c6', out, -2, 0, null, 'Botanical garden, Vyškov'],
    ['m14', 'c8', out, -1, 2, null],
    ['m3', 'c9', out, -1, 0, null],
    ['m9', 'c10', reserved, 1, 3, null, 'Winter market, Olomouc'],
    ['m1', 'c2', reserved, 2, 5, null],
    ['m4', 'c6', reserved, 3, 9, null, 'Greenfield yard, Vyškov'],
    ['m12', 'c5', reserved, 4, 6, null, 'Old Town Hall, Zlín'],
    ['m7', 'c4', reserved, 6, 30, null, 'Kestrel Park, plot 9, Brno'],
]

export const createRentals = (): IRental[] => RENTAL_SEEDS.map(([machineId, customerId, status, start, due, returnedOn, site, notes], index) => {
    const machine = MACHINES.find(({ id }) => id === machineId)!
    return {
        id: `r${index + 1}`,
        number: `R-${1041 + index}`,
        customerId,
        machineId,
        status,
        branch: machine.branch,
        start: getDay(start),
        due: getDay(due),
        returned: returnedOn === null ? null : getDay(returnedOn),
        dailyRate: machine.dailyRate,
        deposit: machine.dailyRate * 3,
        isDelivered: !!site,
        site: site ?? null,
        notes: notes ?? null,
    }
})

export interface IJobSeed {
    id: string
    subject: string
    machineId: string
    kind: number
    mechanic: number
    /** Subject, first day, last day, percent done, own mechanic. */
    tasks: [subject: string, start: number, due: number, done: number, mechanic?: number][]
}

export const JOBS: IJobSeed[] = [
    { id: 'j1', subject: 'Compactor belt and oil', machineId: 'm13', kind: JOB_KIND.service, mechanic: 2, tasks: [['Replace the drive belt', -14, -13, 100], ['Change the exciter oil', -12, -12, 100]] },
    { id: 'j2', subject: 'Mixer drum bearing', machineId: 'm14', kind: JOB_KIND.repair, mechanic: 1, tasks: [['Take out the drum', -9, -9, 100], ['Fit the new bearing', -8, -7, 100]] },
    { id: 'j3', subject: 'Excavator boom cylinder', machineId: 'm6', kind: JOB_KIND.repair, mechanic: 1, tasks: [['Find the leak', -4, -3, 100], ['Order the seal kit', -2, -1, 100, 3], ['Replace the seals', 0, 3, 40], ['Pressure test', 4, 4, 0], ['Clean and touch up', 5, 6, 0, 4]] },
    { id: 'j4', subject: 'Lighting tower service', machineId: 'm12', kind: JOB_KIND.service, mechanic: 3, tasks: [['Oil and filters', 0, 0, 50], ['Replace a lamp head', 1, 1, 0], ['Electrical safety test', 2, 2, 0]] },
    { id: 'j5', subject: 'Core drill brushes', machineId: 'm2', kind: JOB_KIND.repair, mechanic: 2, tasks: [['Replace the motor brushes', 4, 4, 0], ['Test under load', 5, 5, 0]] },
    { id: 'j6', subject: 'Telehandler 1,000 h service', machineId: 'm15', kind: JOB_KIND.service, mechanic: 4, tasks: [['Fluids and filters', 5, 5, 0], ['Brakes and tyres', 6, 7, 0], ['Load test', 8, 8, 0, 1]] },
    { id: 'j7', subject: 'Generator yearly inspection', machineId: 'm10', kind: JOB_KIND.inspection, mechanic: 3, tasks: [['Insulation measurement', 7, 7, 0], ['Report and sticker', 8, 8, 0]] },
    { id: 'j8', subject: 'Mini excavator 500 h service', machineId: 'm4', kind: JOB_KIND.service, mechanic: 1, tasks: [['Hydraulic oil and filters', 12, 12, 0], ['Grease and track tension', 13, 13, 0], ['Test run', 14, 14, 0]] },
]
