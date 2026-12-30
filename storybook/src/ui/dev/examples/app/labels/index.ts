import { useLabels } from '@talxis/frontend'
import { CZECH_APP_LABELS } from './cs'
import { TOOLYARD_LABELS } from './en'

export const useAppLabels = () => useLabels(TOOLYARD_LABELS)

export type AppLabels = ReturnType<typeof useAppLabels>

export type Language = 'en' | 'cs'

export const LANGUAGES = {
    en: {
        labels: { labels: { 'quickFind.columnsHintOperator': 'contains' } },
        userSettings: { lcid: 1033, formatInfoCultureName: 'en-US' },
        tableNames: { customer: 'Customer', machine: 'Machine' },
    },
    cs: {
        labels: { labels: CZECH_APP_LABELS },
        userSettings: { lcid: 1029, formatInfoCultureName: 'cs-CZ' },
        tableNames: { customer: 'Zákazník', machine: 'Stroj' },
    },
}
