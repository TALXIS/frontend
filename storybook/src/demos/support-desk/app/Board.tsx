import React from 'react'
import { Field, Flex, useDataProviderEvents, useDatasetControl, useTheme } from '@talxis/frontend'
import type { ITheme } from '@talxis/frontend'
import type { IRecord } from '@talxis/frontend/data'
import { mergeStyleSets } from '@fluentui/react'
import { TicketCard } from './TicketCard'

const getBoardStyles = (theme: ITheme) => mergeStyleSets({
    lane: { borderRadius: 8, backgroundColor: theme.palette.neutralLighterAlt },
})

const MOVE_MESSAGE = 'move'

interface IBoardProps {
    /** An option set column; each of its options is a lane. */
    laneColumn: string
    onOpen: (record: IRecord) => void
}

export const Board = (props: IBoardProps) => {
    const { notifications } = useDatasetControl()
    //draws again when the records load, change or are saved
    const provider = useDataProviderEvents(['onNewDataLoaded', 'onRecordColumnValueChanged', 'onAfterRecordSaved'])
    const theme = useTheme()
    const styles = React.useMemo(() => getBoardStyles(theme), [theme])
    const lanes = provider.getColumnsMap()[props.laneColumn].metadata?.OptionSet ?? []

    const move = async (record: IRecord, lane: number) => {
        if (Number(record.getValue(props.laneColumn)) === lane) {
            return
        }
        notifications.remove(MOVE_MESSAGE)
        record.setValue(props.laneColumn, lane)
        const { success, errors = [] } = await record.save()
        if (!success) {
            //a refused card goes back to its lane
            record.clearChanges()
            notifications.add({ id: MOVE_MESSAGE, level: 'ERROR', text: errors.map(error => error.message).join(' '), onDismiss: () => notifications.remove(MOVE_MESSAGE) })
        }
    }

    const open = (record: IRecord) => {
        notifications.remove(MOVE_MESSAGE)
        props.onOpen(record)
    }

    return <Flex.Row fill gap={12} overflow='auto'>
        {lanes.map(lane => {
            const records = provider.getRecords().filter(record => Number(record.getValue(props.laneColumn)) === lane.Value)
            return <Flex.Column key={lane.Value} fill minWidth={240} minHeight='max-content' gap={12} padding='12px 8px 8px' className={styles.lane} role='region' aria-label={lane.Label} data-lane={lane.Value}>
                <Flex.Row padding='0 4px'><Field.OptionSet label={`${lane.Label} (${records.length})`} color={lane.Color} /></Flex.Row>
                <Flex.Column gap={8}>
                    {records.map(record => <TicketCard
                        key={record.getRecordId()}
                        ticket={record}
                        lanes={lanes.filter(other => other !== lane)}
                        onOpen={() => open(record)}
                        onMove={value => { move(record, value) }} />)}
                </Flex.Column>
            </Flex.Column>
        })}
    </Flex.Row>
}
