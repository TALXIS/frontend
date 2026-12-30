import type { IRecord } from '@talxis/frontend/data'
import type { AppLabels } from '../labels'
import { CURRENCY } from './providers'
import { RENTAL_STATUS } from './types'

const NO_ERROR = { error: false, errorMessage: '' }

//a date that was not understood stays as text
const isUnread = (value: unknown) => typeof value === 'string' && value !== ''

/** Refuses a date that was not understood, or one before the day in `earliestColumn`. */
export const addDateRule = (record: IRecord, labels: AppLabels, columnName: string, earliest?: { columnName: string; message: string }) =>
    record.expressions.setValidationExpression(columnName, () => {
        const value: unknown = record.getValue(columnName)
        if (isUnread(value)) {
            return { error: true, errorMessage: labels.get('app.dateFormat') }
        }
        const limit: unknown = earliest && record.getValue(earliest.columnName)
        return earliest && value instanceof Date && limit instanceof Date && value < limit ? { error: true, errorMessage: earliest.message } : NO_ERROR
    })

const addAmountRule = (record: IRecord, columnName: string, isRefused: (amount: number) => boolean, errorMessage: string) => {
    record.expressions.setCurrencySymbolExpression(columnName, () => CURRENCY)
    record.expressions.setValidationExpression(columnName, () => {
        const value: unknown = record.getValue(columnName)
        return typeof value === 'number' && isRefused(value) ? { error: true, errorMessage } : NO_ERROR
    })
}

export const createRentalRules = (labels: AppLabels) => (record: IRecord) => {
    addDateRule(record, labels, 'startdate')
    addDateRule(record, labels, 'duedate', { columnName: 'startdate', message: labels.get('rental.dueBeforeStart') })
    addDateRule(record, labels, 'returneddate', { columnName: 'startdate', message: labels.get('rental.returnedBeforeStart') })
    addAmountRule(record, 'dailyrate', amount => amount <= 0, labels.get('rental.rateMissing'))
    addAmountRule(record, 'deposit', amount => amount < 0, labels.get('rental.depositNegative'))
    record.expressions.setRequiredLevelExpression('returneddate', () => Number(record.getValue('status')) === RENTAL_STATUS.returned ? 'required' : 'none')
    record.expressions.setRequiredLevelExpression('site', () => record.getValue('isdelivered') === '1' ? 'required' : 'none')
}

export const createMachineRules = (labels: AppLabels) => (record: IRecord) => {
    addDateRule(record, labels, 'purchased')
    addAmountRule(record, 'dailyrate', amount => amount <= 0, labels.get('rental.rateMissing'))
}

export const createCustomerRules = (labels: AppLabels) => (record: IRecord) => {
    addDateRule(record, labels, 'since')
}
