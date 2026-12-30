import React from 'react'
import { mergeStyles, Text } from '@fluentui/react'
import {
    BreakpointCompactProvider, createFilteringModule, createSortingModule, DatasetControl, Flex, Grid, useCompact, usePcfContext, useTheme,
    type IDatasetControl, type IFlexRenderProps, type IGrid, type IRibbonCommand,
} from '@talxis/frontend'
import { ListWording } from '../../components/ListWording'
import { redrawAfterLoad, showRows } from '../../components/lists'
import { api } from '../../data/api'
import { CUSTOMER_METADATA, getCustomerColumns } from '../../data/columns'
import { ToolyardProvider, toCustomerRow } from '../../data/providers'
import { useAppLabels } from '../../labels'
import { useRowHeight, useSettings } from '../../settings'
import { useNavigation } from '../../shell/navigation'
import { CustomerDetails } from './CustomerDetails'
import { CustomerPanel } from './CustomerPanel'

const GRID_MODULES = [createSortingModule(), createFilteringModule()]

//the provider takes no ref
const BREAKPOINT = { onRender: ({ ref, ...boxProps }: IFlexRenderProps) => <BreakpointCompactProvider {...boxProps} maxCompactWidth={900} /> }

interface ICustomersGridProps {
    selectedId?: string
    onSelect: (customerId: string) => void
}

const CustomersGrid = (props: ICustomersGridProps) => {
    const rowHeight = useRowHeight()
    const gridRef = React.useRef<IGrid>()
    const propsRef = React.useRef(props)
    propsRef.current = props

    React.useEffect(() => { gridRef.current?.cells.render() }, [props.selectedId])

    const onSetup = (grid: IGrid) => {
        redrawAfterLoad(grid)
        grid.rows.events.addEventListener('onRowClicked', record => propsRef.current.onSelect(record.getRecordId()))
        grid.hooks.openRecord.add(request => {
            request.isHandled = true
            propsRef.current.onSelect(request.record.getRecordId())
        })
        grid.cells.hooks.theme.add((builder, { record, columnName, row, value }) => {
            if (row !== 'record') {
                return
            }
            if (record.getRecordId() === propsRef.current.selectedId) {
                builder.tint(grid.fluentTheme.palette.themePrimary)
            }
            if (columnName === 'overduerentals' && Number(value) > 0) {
                builder.tint(grid.fluentTheme.palette.red, 'strong')
            }
        })
    }

    return <Grid.ClientSide rowHeight={rowHeight} stateKey='grid' modules={GRID_MODULES} onSetup={onSetup} onReady={grid => { gridRef.current = grid }} />
}

const Customers = () => {
    const labels = useAppLabels()
    const theme = useTheme()
    const isCompact = useCompact()
    const { formatting } = usePcfContext()
    const { settings } = useSettings()
    const { targetId } = useNavigation()
    const controlRef = React.useRef<IDatasetControl>()
    const [selectedId, setSelectedId] = React.useState(targetId)
    const [isAdding, setIsAdding] = React.useState(false)
    const detailsClass = React.useMemo(() => mergeStyles({ borderLeft: `1px solid ${theme.semanticColors.bodyDivider}` }), [theme])

    const loadRows = async () => (await api.getCustomers()).map(toCustomerRow)

    const onLoad = async () => ({
        provider: new ToolyardProvider({ dataSource: await loadRows(), columns: getCustomerColumns(labels), metadata: CUSTOMER_METADATA, formatting, sorting: [{ name: 'name', sortDirection: 0 }] }),
    })

    const loadCommands = (): IRibbonCommand[] => [{ id: 'new', label: labels.get('customers.new'), icon: { name: 'AddFriend' }, onExecute: () => setIsAdding(true) }]

    const refreshList = async () => showRows(controlRef.current, await loadRows())

    const onAdded = async (customerId: string) => {
        setIsAdding(false)
        setSelectedId(customerId)
        await refreshList()
    }

    return <Flex.Row fill>
        <Flex.Fill hidden={isCompact && !!selectedId}>
            <ListWording search={labels.get('customers.search')} empty={labels.get('customers.empty')}>
                <DatasetControl.Root stateKey={`customers-${settings.language}`} onLoad={onLoad} height='100%' onSetup={control => { controlRef.current = control }}>
                    <DatasetControl.Header>
                        <DatasetControl.Header.End>
                            <DatasetControl.Ribbon onLoad={loadCommands} />
                            <DatasetControl.QuickFind />
                        </DatasetControl.Header.End>
                    </DatasetControl.Header>
                    <DatasetControl.Notifications />
                    <DatasetControl.Body><CustomersGrid selectedId={selectedId} onSelect={setSelectedId} /></DatasetControl.Body>
                </DatasetControl.Root>
            </ListWording>
        </Flex.Fill>
        {(!isCompact || selectedId) && <Flex.Fill minWidth={isCompact ? undefined : 360} className={isCompact ? undefined : detailsClass}>
            {selectedId
                ? <CustomerDetails key={selectedId} customerId={selectedId} onBack={isCompact ? () => setSelectedId(undefined) : undefined} onChanged={refreshList} />
                : <Flex.Root align='center' justify='center' gap={8} padding={24}>
                    <Text as='h1' variant='mediumPlus'>{labels.get('customers.pickTitle')}</Text>
                    <Text>{labels.get('customers.pickText')}</Text>
                </Flex.Root>}
        </Flex.Fill>}
        {isAdding && <CustomerPanel onClose={() => setIsAdding(false)} onSaved={onAdded} />}
    </Flex.Row>
}

export const CustomersPage = () => <Flex.Root components={BREAKPOINT}><Customers /></Flex.Root>
