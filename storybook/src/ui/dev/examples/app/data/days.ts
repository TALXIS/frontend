import dayjs from 'dayjs'
import { DateTimeBehavior, isDate, toServerDate } from '@talxis/frontend/data'

export const DAY_FORMAT = 'YYYY-MM-DD'

/** A day counted from today, as the server stores it. */
export const getDay = (offset = 0): string => dayjs().add(offset, 'day').format(DAY_FORMAT)

export const addDays = (day: string, count: number): string => dayjs(day).add(count, 'day').format(DAY_FORMAT)

export const getDaysBetween = (from: string, to: string): number => dayjs(to).diff(dayjs(from), 'day')

/** The days a rental is charged for. */
export const getChargedDays = (start: string, due: string): number => Math.max(1, getDaysBetween(start, due))

export const toDay = (value: unknown): string | null => isDate(value) ? toServerDate(value, { behavior: DateTimeBehavior.DateOnly, dateOnly: true }) : null
