import React from 'react'
import { createAggregationModule, createFilteringModule, createRowSelectionModule, createSortingModule, Grid, type IGrid } from '@talxis/frontend'
import type { IRecord } from '@talxis/frontend/data'
import { redrawAfterLoad } from '../../components/lists'
import { getDay, getDaysBetween, toDay } from '../../data/days'
import { RENTAL_STATUS } from '../../data/types'
import { useAppLabels } from '../../labels'
import { useRowHeight } from '../../settings'
import { useNavigation } from '../../shell/navigation'

const LIST_MODULES = [createRowSelectionModule({ mode: 'multiple' }), createSortingModule(), createFilteringModule(), createAggregationModule()]
const DETAIL_MODULES = [createSortingModule()]

export const isOut = (record: IRecord) => Number(record.getValue('status')) === RENTAL_STATUS.out

/** Days past the day it is due back; `undefined` for a rental that is not out. */
const getDaysLate = (record: IRecord): number | undefined => {
    const due = toDay(record.getValue('duedate'))
    return due && isOut(record) ? getDaysBetween(due, getDay()) : undefined
}

interface IRentalsGridProps {
    onOpen: (rental: { id: string; number: string }) => void
    /** Offers returning a rental on its row, and selecting several. */
    onReturn?: (records: IRecord[]) => void
}

export const RentalsGrid = (props: IRentalsGridProps) => {
    const labels = useAppLabels()
    const { goTo } = useNavigation()
    const rowHeight = useRowHeight()
    const propsRef = React.useRef(props)
    propsRef.current = props

    const onSetup = (grid: IGrid) => {
        const { palette } = grid.fluentTheme
        redrawAfterLoad(grid)

        grid.hooks.openRecord.add(request => {
            request.isHandled = true
            if (request.reference.id.guid === request.record.getRecordId()) {
                propsRef.current.onOpen({ id: request.record.getRecordId(), number: request.record.getValue('number') })
            }
            else {
                goTo(request.columnName === 'customer' ? 'customers' : 'machines', request.reference.id.guid)
            }
        })

        grid.cells.hooks.theme.add((builder, { record, columnName, row }) => {
            const daysLate = row === 'record' && columnName === 'duedate' ? getDaysLate(record) : undefined
            if (daysLate !== undefined && daysLate >= 0) {
                builder.tint(daysLate > 0 ? palette.red : palette.yellowDark, 'strong')
            }
        })

        grid.cells.hooks.control.add((result, { record, columnName, row }) => {
            const daysLate = row === 'record' && columnName === 'duedate' ? getDaysLate(record) : undefined
            if (daysLate !== undefined && daysLate >= 0) {
                result.control.parameters.SuffixIcon = { raw: daysLate > 0
                    ? { iconName: 'Warning', title: labels.get('rentals.overdueBy', { count: daysLate }) }
                    : { iconName: 'Clock', title: labels.get('rentals.dueToday') } }
            }
        })

        grid.cells.hooks.commands.add((result, { record, columnName, row }) => {
            if (row === 'record' && columnName === 'number' && propsRef.current.onReturn && isOut(record)) {
                result.commands.push({ key: 'return', text: labels.get('rentals.return'), iconName: 'ReturnToSession', iconOnly: true, onExecute: () => propsRef.current.onReturn?.([record]) })
            }
        })
    }

    return <Grid.ClientSide enableOptionSetColors rowHeight={rowHeight} stateKey='grid' modules={props.onReturn ? LIST_MODULES : DETAIL_MODULES} onSetup={onSetup} />
}
