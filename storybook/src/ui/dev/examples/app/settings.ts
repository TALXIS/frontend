import React from 'react'
import type { Language } from './labels'

export interface ISettings {
    language: Language
    isDark: boolean
    isCompactRows: boolean
    homeBranch: number
    rentalDays: number
}

export const DEFAULT_SETTINGS: ISettings = { language: 'en', isDark: false, isCompactRows: false, homeBranch: 1, rentalDays: 3 }

interface ISettingsContext {
    settings: ISettings
    onChange: (changes: Partial<ISettings>) => void
}

export const SettingsContext = React.createContext<ISettingsContext>({ settings: DEFAULT_SETTINGS, onChange: () => undefined })

export const useSettings = () => React.useContext(SettingsContext)

export const useRowHeight = () => useSettings().settings.isCompactRows ? 34 : 42
