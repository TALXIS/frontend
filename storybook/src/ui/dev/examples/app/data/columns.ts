import { DataTypes, DateTimeBehavior, type IColumn } from '@talxis/frontend/data'
import type { AppLabels } from '../labels'
import { AVAILABILITY, CONDITION, JOB_KIND, RENTAL_STATUS } from './types'

const DATE_ONLY = { Behavior: DateTimeBehavior.DateOnly }
const REQUIRED = { RequiredLevel: 2 }

export const BRANCHES = [1, 2, 3] as const
export const MECHANICS = ['Petra Novak', 'Jonas Weber', 'Adela Cermak', 'Marek Vlk']

export const getBranchOptions = (labels: AppLabels) => BRANCHES.map(branch => ({ Value: branch, Label: labels.get(`branch.${branch}`), Color: '' }))

const getYesNo = (labels: AppLabels) => [{ Value: 1, Label: labels.get('app.yes'), Color: '' }, { Value: 0, Label: labels.get('app.no'), Color: '' }]

export const RENTAL_METADATA = { PrimaryIdAttribute: 'rentalid', PrimaryNameAttribute: 'number', LogicalName: 'rental', QuickFindColumns: ['number', 'customer', 'machine', 'site'] }

export const getRentalColumns = (labels: AppLabels): IColumn[] => [
    { name: 'number', displayName: labels.get('rental.number'), dataType: DataTypes.SingleLineText, isPrimary: true, isPersistent: true, visualSizeFactor: 110 },
    { name: 'customer', displayName: labels.get('rental.customer'), dataType: DataTypes.LookupSimple, visualSizeFactor: 210, metadata: REQUIRED },
    { name: 'machine', displayName: labels.get('rental.machine'), dataType: DataTypes.LookupSimple, visualSizeFactor: 220, metadata: REQUIRED },
    {
        name: 'status', displayName: labels.get('rental.status'), dataType: DataTypes.OptionSet, isPersistent: true, visualSizeFactor: 120, metadata: {
            ...REQUIRED, OptionSet: [
                { Value: RENTAL_STATUS.reserved, Label: labels.get('rental.statusReserved'), Color: '#8764b8' },
                { Value: RENTAL_STATUS.out, Label: labels.get('rental.statusOut'), Color: '#0078d4' },
                { Value: RENTAL_STATUS.returned, Label: labels.get('rental.statusReturned'), Color: '#107c10' },
                { Value: RENTAL_STATUS.cancelled, Label: labels.get('rental.statusCancelled'), Color: '#605e5c' },
            ],
        },
    },
    { name: 'startdate', displayName: labels.get('rental.start'), dataType: DataTypes.DateAndTimeDateOnly, visualSizeFactor: 110, metadata: { ...REQUIRED, ...DATE_ONLY } },
    { name: 'duedate', displayName: labels.get('rental.due'), dataType: DataTypes.DateAndTimeDateOnly, isPersistent: true, visualSizeFactor: 140, metadata: { ...REQUIRED, ...DATE_ONLY } },
    { name: 'returneddate', displayName: labels.get('rental.returned'), dataType: DataTypes.DateAndTimeDateOnly, visualSizeFactor: 130, metadata: DATE_ONLY },
    { name: 'branch', displayName: labels.get('rental.branch'), dataType: DataTypes.OptionSet, visualSizeFactor: 110, metadata: { ...REQUIRED, OptionSet: getBranchOptions(labels) } },
    { name: 'dailyrate', displayName: labels.get('rental.rate'), dataType: DataTypes.Currency, visualSizeFactor: 130, metadata: { ...REQUIRED, Precision: 2 } },
    { name: 'deposit', displayName: labels.get('rental.deposit'), dataType: DataTypes.Currency, visualSizeFactor: 130, metadata: { Precision: 2 } },
    { name: 'total', displayName: labels.get('rental.total'), dataType: DataTypes.Currency, visualSizeFactor: 150, metadata: { Precision: 2 }, aggregation: { aggregationFunction: 'sum' } },
    { name: 'isdelivered', displayName: labels.get('rental.isDelivered'), dataType: DataTypes.TwoOptions, visualSizeFactor: 130, metadata: { OptionSet: getYesNo(labels) } },
    { name: 'site', displayName: labels.get('rental.site'), dataType: DataTypes.SingleLineText, visualSizeFactor: 240, metadata: { MaxLength: 200 } },
    { name: 'notes', displayName: labels.get('rental.notes'), dataType: DataTypes.Multiple, visualSizeFactor: 260 },
]

export const MACHINE_METADATA = { PrimaryIdAttribute: 'machineid', PrimaryNameAttribute: 'name', LogicalName: 'machine', QuickFindColumns: ['code', 'name', 'category'] }

const READ_ONLY = { IsValidForUpdate: false }

export const getMachineColumns = (labels: AppLabels): IColumn[] => [
    { name: 'code', displayName: labels.get('machine.code'), dataType: DataTypes.SingleLineText, isPrimary: true, isPersistent: true, visualSizeFactor: 100, metadata: READ_ONLY },
    { name: 'name', displayName: labels.get('machine.name'), dataType: DataTypes.SingleLineText, isPersistent: true, visualSizeFactor: 260, metadata: { ...REQUIRED, MaxLength: 100 } },
    {
        name: 'category', displayName: labels.get('machine.category'), dataType: DataTypes.OptionSet, visualSizeFactor: 150, metadata: {
            ...REQUIRED, OptionSet: [
                { Value: 1, Label: labels.get('machine.categoryDrill'), Color: '' },
                { Value: 2, Label: labels.get('machine.categoryExcavator'), Color: '' },
                { Value: 3, Label: labels.get('machine.categoryScaffold'), Color: '' },
                { Value: 4, Label: labels.get('machine.categoryGenerator'), Color: '' },
                { Value: 5, Label: labels.get('machine.categoryOther'), Color: '' },
            ],
        },
    },
    {
        name: 'condition', displayName: labels.get('machine.condition'), dataType: DataTypes.OptionSet, isPersistent: true, visualSizeFactor: 150, metadata: {
            ...REQUIRED, OptionSet: [
                { Value: CONDITION.good, Label: labels.get('machine.conditionGood'), Color: '#107c10' },
                { Value: CONDITION.worn, Label: labels.get('machine.conditionWorn'), Color: '#c19c00' },
                { Value: CONDITION.needsService, Label: labels.get('machine.conditionService'), Color: '#ca5010' },
                { Value: CONDITION.broken, Label: labels.get('machine.conditionBroken'), Color: '#a4262c' },
            ],
        },
    },
    {
        name: 'availability', displayName: labels.get('machine.availability'), dataType: DataTypes.OptionSet, visualSizeFactor: 140, metadata: {
            ...READ_ONLY, OptionSet: [
                { Value: AVAILABILITY.available, Label: labels.get('machine.available'), Color: '#107c10' },
                { Value: AVAILABILITY.rented, Label: labels.get('machine.rented'), Color: '#0078d4' },
                { Value: AVAILABILITY.workshop, Label: labels.get('machine.inWorkshop'), Color: '#8764b8' },
                { Value: AVAILABILITY.unavailable, Label: labels.get('machine.unavailable'), Color: '#605e5c' },
            ],
        },
    },
    { name: 'branch', displayName: labels.get('machine.branch'), dataType: DataTypes.OptionSet, visualSizeFactor: 130, metadata: { ...REQUIRED, OptionSet: getBranchOptions(labels) } },
    { name: 'dailyrate', displayName: labels.get('machine.rate'), dataType: DataTypes.Currency, visualSizeFactor: 130, metadata: { ...REQUIRED, Precision: 2 } },
    { name: 'nextservice', displayName: labels.get('machine.nextService'), dataType: DataTypes.DateAndTimeDateOnly, visualSizeFactor: 150, metadata: { ...READ_ONLY, ...DATE_ONLY } },
    { name: 'purchased', displayName: labels.get('machine.purchased'), dataType: DataTypes.DateAndTimeDateOnly, visualSizeFactor: 130, metadata: DATE_ONLY },
    { name: 'notes', displayName: labels.get('machine.notes'), dataType: DataTypes.Multiple, visualSizeFactor: 260 },
]

export const CUSTOMER_METADATA = { PrimaryIdAttribute: 'customerid', PrimaryNameAttribute: 'name', LogicalName: 'customer', QuickFindColumns: ['name', 'contact', 'phone', 'city'] }

export const getCustomerColumns = (labels: AppLabels): IColumn[] => [
    { name: 'name', displayName: labels.get('customer.name'), dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 230, metadata: { ...REQUIRED, MaxLength: 100 } },
    { name: 'openrentals', displayName: labels.get('customer.open'), dataType: DataTypes.WholeNone, visualSizeFactor: 120 },
    { name: 'overduerentals', displayName: labels.get('customer.overdue'), dataType: DataTypes.WholeNone, visualSizeFactor: 120 },
    { name: 'phone', displayName: labels.get('customer.phone'), dataType: DataTypes.SingleLinePhone, visualSizeFactor: 160, metadata: REQUIRED },
    { name: 'city', displayName: labels.get('customer.city'), dataType: DataTypes.SingleLineText, visualSizeFactor: 130 },
    { name: 'contact', displayName: labels.get('customer.contact'), dataType: DataTypes.SingleLineText, isHidden: true, metadata: REQUIRED },
    {
        name: 'segment', displayName: labels.get('customer.segment'), dataType: DataTypes.OptionSet, isHidden: true, metadata: {
            ...REQUIRED, OptionSet: [
                { Value: 1, Label: labels.get('customer.segmentBuilder'), Color: '' },
                { Value: 2, Label: labels.get('customer.segmentTrade'), Color: '' },
                { Value: 3, Label: labels.get('customer.segmentPrivate'), Color: '' },
            ],
        },
    },
    { name: 'email', displayName: labels.get('customer.email'), dataType: DataTypes.SingleLineEmail, isHidden: true },
    { name: 'since', displayName: labels.get('customer.since'), dataType: DataTypes.DateAndTimeDateOnly, isHidden: true, metadata: DATE_ONLY },
    { name: 'notes', displayName: labels.get('customer.notes'), dataType: DataTypes.Multiple, isHidden: true },
]

export const TASK_METADATA = { PrimaryIdAttribute: 'taskid', LogicalName: 'task' }

export const KIND_COLORS: { [kind: number]: string } = { [JOB_KIND.service]: '#0078d4', [JOB_KIND.repair]: '#ca5010', [JOB_KIND.inspection]: '#8764b8' }

export const getTaskColumns = (labels: AppLabels, subjectWidth: number): IColumn[] => [
    { name: 'subject', displayName: labels.get('workshop.task'), dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: subjectWidth, metadata: REQUIRED },
    { name: 'machine', displayName: labels.get('workshop.machine'), dataType: DataTypes.LookupSimple, visualSizeFactor: 200, metadata: READ_ONLY },
    {
        name: 'kind', displayName: labels.get('workshop.kind'), dataType: DataTypes.OptionSet, visualSizeFactor: 120, metadata: {
            OptionSet: [
                { Value: JOB_KIND.service, Label: labels.get('workshop.kindService'), Color: KIND_COLORS[JOB_KIND.service] },
                { Value: JOB_KIND.repair, Label: labels.get('workshop.kindRepair'), Color: KIND_COLORS[JOB_KIND.repair] },
                { Value: JOB_KIND.inspection, Label: labels.get('workshop.kindInspection'), Color: KIND_COLORS[JOB_KIND.inspection] },
            ],
        },
    },
    { name: 'mechanic', displayName: labels.get('workshop.mechanic'), dataType: DataTypes.OptionSet, visualSizeFactor: 140, metadata: { OptionSet: MECHANICS.map((name, index) => ({ Value: index + 1, Label: name, Color: '' })) } },
    { name: 'start', displayName: labels.get('workshop.start'), dataType: DataTypes.DateAndTimeDateOnly, visualSizeFactor: 120, metadata: DATE_ONLY },
    { name: 'due', displayName: labels.get('workshop.due'), dataType: DataTypes.DateAndTimeDateOnly, visualSizeFactor: 120, metadata: DATE_ONLY },
    { name: 'done', displayName: labels.get('workshop.done'), dataType: DataTypes.WholeNone, visualSizeFactor: 130, metadata: { MinValue: 0, MaxValue: 100 } },
    { name: 'notes', displayName: labels.get('workshop.notes'), dataType: DataTypes.Multiple, isHidden: true },
    { name: 'taskid', displayName: 'ID', dataType: DataTypes.SingleLineText, isHidden: true },
    { name: 'parentid', displayName: 'Parent', dataType: DataTypes.LookupSimple, isHidden: true },
    { name: 'stackrank', displayName: 'Rank', dataType: DataTypes.SingleLineText, isHidden: true },
    { name: 'statecode', displayName: 'State', dataType: DataTypes.WholeNone, isHidden: true },
]
