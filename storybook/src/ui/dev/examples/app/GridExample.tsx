import React from 'react'
import { App, BreakpointCompactProvider, Flex, type IFlexRenderProps } from '@talxis/frontend'
import { setTableNames } from './components/ReferenceLookup'
import { LANGUAGES } from './labels'
import { CustomersPage } from './pages/customers/CustomersPage'
import { MachinesPage } from './pages/machines/MachinesPage'
import { RentalsPage } from './pages/rentals/RentalsPage'
import { SettingsPage } from './pages/settings/SettingsPage'
import { WorkshopPage } from './pages/workshop/WorkshopPage'
import { DEFAULT_SETTINGS, SettingsContext, type ISettings } from './settings'
import { AppDialogs } from './shell/AppDialogs'
import { NavigationProvider, useNavigation, type Page } from './shell/navigation'
import { Shell } from './shell/Shell'
import { DARK_THEME, LIGHT_THEME } from './theme'

const PAGES: { [page in Page]: React.ComponentType } = {
    rentals: RentalsPage,
    machines: MachinesPage,
    workshop: WorkshopPage,
    customers: CustomersPage,
    settings: SettingsPage,
}

//the provider takes no ref
const BREAKPOINT = { onRender: ({ ref, ...boxProps }: IFlexRenderProps) => <BreakpointCompactProvider {...boxProps} maxCompactWidth={900} /> }

const CurrentPage = () => {
    const { page, targetId } = useNavigation()
    const PageContent = PAGES[page]
    return <PageContent key={targetId} />
}

export const GridExample = () => {
    const [settings, setSettings] = React.useState(DEFAULT_SETTINGS)
    const { labels, userSettings, tableNames } = LANGUAGES[settings.language]
    const settingsContext = React.useMemo(() => ({
        settings,
        onChange: (changes: Partial<ISettings>) => setSettings(current => ({ ...current, ...changes })),
    }), [settings])

    React.useEffect(() => setTableNames(tableNames), [tableNames])

    return <SettingsContext.Provider value={settingsContext}>
        <App userSettings={userSettings} labels={labels} appTheme={settings.isDark ? DARK_THEME : LIGHT_THEME}>
            <AppDialogs>
                <NavigationProvider>
                    <Flex.Root components={BREAKPOINT}>
                        <Shell><CurrentPage /></Shell>
                    </Flex.Root>
                </NavigationProvider>
            </AppDialogs>
        </App>
    </SettingsContext.Provider>
}
