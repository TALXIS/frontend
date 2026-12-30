import React from 'react'
import { usePcfContext } from '@talxis/frontend'
import { useAppLabels } from '../labels'

export type Page = 'rentals' | 'machines' | 'workshop' | 'customers' | 'settings'

interface INavigation {
    page: Page
    /** The record the page was opened for. */
    targetId?: string
    goTo: (page: Page, targetId?: string) => Promise<void>
    guardRef: React.MutableRefObject<(() => boolean) | undefined>
}

const NavigationContext = React.createContext<INavigation | undefined>(undefined)

export const useNavigation = (): INavigation => {
    const navigation = React.useContext(NavigationContext)
    if (!navigation) {
        throw new Error('useNavigation needs a NavigationProvider above it.')
    }
    return navigation
}

export const NavigationProvider = (props: { children: React.ReactNode }) => {
    const { navigation: dialogs } = usePcfContext()
    const labels = useAppLabels()
    const [location, setLocation] = React.useState<{ page: Page; targetId?: string }>({ page: 'rentals' })
    const guardRef = React.useRef<() => boolean>()

    const goTo = async (page: Page, targetId?: string) => {
        if (page === location.page && targetId === location.targetId) {
            return
        }
        if (guardRef.current?.()) {
            const { confirmed } = await dialogs.openConfirmDialog({ title: labels.get('app.leaveUnsavedTitle'), text: labels.get('app.leaveUnsavedText'), confirmButtonLabel: labels.get('app.leave') })
            if (!confirmed) {
                return
            }
        }
        setLocation({ page, targetId })
    }

    return <NavigationContext.Provider value={{ ...location, goTo, guardRef }}>{props.children}</NavigationContext.Provider>
}

/** Asks before the user leaves the page while `isDirty` answers yes. */
export const useLeaveGuard = (isDirty: () => boolean) => {
    const { guardRef } = useNavigation()
    React.useEffect(() => {
        const onBeforeUnload = (event: BeforeUnloadEvent) => {
            if (isDirty()) {
                event.preventDefault()
            }
        }
        guardRef.current = isDirty
        window.addEventListener('beforeunload', onBeforeUnload)
        return () => {
            guardRef.current = undefined
            window.removeEventListener('beforeunload', onBeforeUnload)
        }
    }, [])
}
