import React from 'react'
import { mergeStyles, Pivot, PivotItem, Text } from '@fluentui/react'
import { createDarkTheme, createLightTheme, FluentProvider, NavDrawer, NavDrawerBody, NavItem, type BrandVariants, type Theme } from '@fluentui/react-components'
import { CalendarLtr20Regular, People20Regular, VehicleTruckProfile20Regular, Wrench20Regular } from '@fluentui/react-icons'
import { Flex, getTextColorForBackground, mixColors, Ribbon, ThemeProvider, useCompact, useTheme, useThemeBuilder, type IRibbonCommand, type ITheme } from '@talxis/frontend'
import { useAppLabels } from '../labels'
import { useNavigation, type Page } from './navigation'

const BRAND_STEPS = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100, 110, 120, 130, 140, 150, 160]

//v9's brand ramp from the app theme's primary colour, which is step 80
const createNavTheme = (theme: ITheme): Theme => {
    const primary = theme.palette.themePrimary
    const brand = Object.fromEntries(BRAND_STEPS.map(step => [step, step <= 80 ? mixColors(primary, '#000000', step / 80) : mixColors(primary, '#ffffff', (160 - step) / 80)])) as unknown as BrandVariants
    const base = theme.isInverted ? createDarkTheme(brand) : createLightTheme(brand)
    return { ...base, fontFamilyBase: theme.fonts.medium.fontFamily ?? base.fontFamilyBase }
}

const AREAS: { page: Exclude<Page, 'settings'>; iconName: string; icon: JSX.Element }[] = [
    { page: 'rentals', iconName: 'Calendar', icon: <CalendarLtr20Regular /> },
    { page: 'machines', iconName: 'DeliveryTruck', icon: <VehicleTruckProfile20Regular /> },
    { page: 'workshop', iconName: 'Repair', icon: <Wrench20Regular /> },
    { page: 'customers', iconName: 'People', icon: <People20Regular /> },
]

const isPage = (value: unknown): value is Page => AREAS.some(area => area.page === value)

const BAR_CLASS = mergeStyles({ height: 48 })
//the drawer is as tall as the box around it
const NAV_CLASS = mergeStyles({ display: 'flex' })
//Fluent v9 sets a width of its own
const DRAWER_CLASS = mergeStyles({ selectors: { '&&': { width: 208 } } })

const AppBar = () => {
    const theme = useTheme()
    const labels = useAppLabels()
    const { goTo } = useNavigation()
    const goToRef = React.useRef(goTo)
    goToRef.current = goTo
    const onBrand = getTextColorForBackground(theme.palette.themePrimary)
    const barTheme = useThemeBuilder({ colors: { primary: onBrand, background: theme.palette.themePrimary, text: onBrand } })

    const loadCommands = (): IRibbonCommand[] => [
        { id: 'settings', label: labels.get('nav.settings'), icon: { name: 'Settings', only: true }, onExecute: () => goToRef.current('settings') },
    ]

    return <Flex.Row align='center' gap={16} padding='0 8px 0 16px' className={BAR_CLASS} components={{ onRender: boxProps => <ThemeProvider {...boxProps} theme={barTheme} /> }}>
        <Text variant='large'>{labels.get('app.name')}</Text>
        <Flex.Fill minWidth={44}><Ribbon.Root key={`${theme.id}-${labels.get('nav.settings')}`} align='end' onLoad={loadCommands} /></Flex.Fill>
    </Flex.Row>
}

const Tabs = () => {
    const theme = useTheme()
    const labels = useAppLabels()
    const { page, goTo } = useNavigation()
    const barClass = React.useMemo(() => mergeStyles({ borderBottom: `1px solid ${theme.semanticColors.bodyDivider}` }), [theme])

    const onLinkClick = (item?: PivotItem) => {
        const area = item?.props.itemKey
        if (isPage(area)) {
            goTo(area)
        }
    }

    return <Flex.Row role='navigation' aria-label={labels.get('nav.label')} padding='0 8px' className={barClass}>
        <Flex.Fill>
            <Pivot headersOnly overflowBehavior='menu' selectedKey={page === 'settings' ? null : page} onLinkClick={onLinkClick}>
                {AREAS.map(area => <PivotItem key={area.page} itemKey={area.page} headerText={labels.get(`nav.${area.page}`)} itemIcon={area.iconName} />)}
            </Pivot>
        </Flex.Fill>
    </Flex.Row>
}

const Drawer = () => {
    const theme = useTheme()
    const labels = useAppLabels()
    const { page, goTo } = useNavigation()
    const navTheme = React.useMemo(() => createNavTheme(theme), [theme])
    return <FluentProvider theme={navTheme} className={NAV_CLASS}>
        <NavDrawer open type='inline' className={DRAWER_CLASS} aria-label={labels.get('nav.label')} selectedValue={page} onNavItemSelect={(_event, data) => { if (isPage(data.value)) goTo(data.value) }}>
            <NavDrawerBody>
                {AREAS.map(area => <NavItem key={area.page} value={area.page} icon={area.icon}>{labels.get(`nav.${area.page}`)}</NavItem>)}
            </NavDrawerBody>
        </NavDrawer>
    </FluentProvider>
}

export const Shell = (props: { children: React.ReactNode }) => {
    const isCompact = useCompact()
    return <>
        <AppBar />
        {isCompact && <Tabs />}
        <Flex.Row fill>
            {!isCompact && <Drawer />}
            <Flex.Fill role='main'>{props.children}</Flex.Fill>
        </Flex.Row>
    </>
}
