import React from 'react'
import { IconButton, Link, mergeStyleSets, Text, type IButton } from '@fluentui/react'
import { Card, Field, Flex, getSelectedOptions, LoadingOverlay, useDataProviderEvents, useDatasetControl, useSurfaceMenuProps, useTheme, type ITheme } from '@talxis/frontend'
import type { IRecord } from '@talxis/frontend/data'
import { escapeHtml } from '../../components/lists'
import { useAppLabels } from '../../labels'

const LANE_COLUMN = 'condition'
const CARD_COLUMNS = ['branch', 'dailyrate', 'nextservice']

const getBoardStyles = (theme: ITheme) => mergeStyleSets({
    //what the loading overlay covers
    board: { position: 'relative' },
    lane: { borderRadius: 8, backgroundColor: theme.palette.neutralLighterAlt },
    dropLane: { outline: `2px solid ${theme.palette.themePrimary}`, outlineOffset: -2 },
})

interface ILane {
    value: number
    label: string
    color?: string
}

interface IMachineCardProps {
    record: IRecord
    lanes: ILane[]
    hasFocus: boolean
    onOpen: () => void
    onMove: (condition: number) => void
}

const MachineCard = (props: IMachineCardProps) => {
    const { record } = props
    const labels = useAppLabels()
    const menuButtonRef = React.useRef<IButton>(null)
    const { name } = record.getNamedReference()
    const menuTitle = labels.get('machines.moveTo', { name })
    const [availability] = getSelectedOptions(record.getValue('availability'), record.getField('availability').getColumn())
    const menuProps = useSurfaceMenuProps({
        items: props.lanes.map(lane => ({ key: String(lane.value), text: lane.label, onClick: () => props.onMove(lane.value) })),
    })

    //a moved card is a new element in its new lane
    React.useEffect(() => {
        if (props.hasFocus) {
            menuButtonRef.current?.focus()
        }
    }, [])

    return <Card.Root components={{
        onRender: rootProps => <div {...rootProps} draggable onDragStart={event => event.dataTransfer.setData('text/plain', record.getRecordId())} />,
    }}>
        <Card.Header>
            <Card.Header.Start><Card.Title><Link onClick={props.onOpen}>{name}</Link></Card.Title></Card.Header.Start>
            <Card.Header.End>
                <IconButton componentRef={menuButtonRef} iconProps={{ iconName: 'More' }} onRenderMenuIcon={() => null} menuProps={menuProps} title={menuTitle} ariaLabel={menuTitle} />
            </Card.Header.End>
        </Card.Header>
        <Card.Body>
            <Flex.Column gap={8}>
                <Flex.Row align='center' gap={8} wrap>
                    <Text variant='small'>{record.getFormattedValue('code')}</Text>
                    {availability && <Field.OptionSet label={availability.label} color={availability.color} />}
                </Flex.Row>
                <Field.List>
                    {CARD_COLUMNS.filter(column => record.getFormattedValue(column)).map(column => <Field.Value key={column} label={record.getField(column).getColumn().displayName ?? column}>
                        {record.getFormattedValue(column)}
                    </Field.Value>)}
                </Field.List>
            </Flex.Column>
        </Card.Body>
    </Card.Root>
}

/** The machines as cards in a lane for each condition. */
export const ConditionBoard = (props: { onOpen: (record: IRecord) => void }) => {
    const control = useDatasetControl()
    const provider = useDataProviderEvents(['onLoading', 'onNewDataLoaded', 'onRecordColumnValueChanged', 'onAfterRecordSaved', 'onAfterRecordsDeleted'])
    const labels = useAppLabels()
    const theme = useTheme()
    const styles = React.useMemo(() => getBoardStyles(theme), [theme])
    const [dropValue, setDropValue] = React.useState<number>()
    const [movedId, setMovedId] = React.useState<string>()

    const getCondition = (record: IRecord) => Number(record.getValue(LANE_COLUMN))
    const records = provider.getRecords()
    const lanes: ILane[] = (provider.getColumnsMap()[LANE_COLUMN].metadata?.OptionSet ?? []).map(option => ({ value: option.Value, label: option.Label, color: option.Color }))

    const move = async (record: IRecord, condition: number) => {
        if (getCondition(record) === condition) {
            return
        }
        const messageId = 'board-move'
        control.notifications.remove(messageId)
        setMovedId(record.getRecordId())
        record.setValue(LANE_COLUMN, condition)
        const result = await record.save()
        if (result.success) {
            return
        }
        record.clearChanges()
        const reason = result.errors?.map(error => error.message).join(' ') ?? ''
        control.notifications.add({
            id: messageId,
            level: 'ERROR',
            text: escapeHtml(labels.get('machines.moveFailed', { name: record.getNamedReference().name, reason })),
            onDismiss: () => control.notifications.remove(messageId),
        })
    }

    const onDrop = (event: React.DragEvent, condition: number) => {
        event.preventDefault()
        setDropValue(undefined)
        const record = provider.getRecordsMap()[event.dataTransfer.getData('text/plain')]
        if (record) {
            move(record, condition)
        }
    }

    return <Flex.Row fill className={styles.board}>
        <Flex.Row fill gap={12} padding='0 8px 8px' overflow='auto'>
            {lanes.map(lane => {
                const laneRecords = records.filter(record => getCondition(record) === lane.value)
                return <Flex.Column key={lane.value} fill minWidth={260} role='region' aria-label={lane.label} className={dropValue === lane.value ? `${styles.lane} ${styles.dropLane}` : styles.lane}
                    onDragOver={event => { event.preventDefault(); setDropValue(lane.value) }}
                    onDragLeave={() => setDropValue(undefined)}
                    onDrop={event => onDrop(event, lane.value)}>
                    <Flex.Row align='center' gap={8} padding='12px 12px 4px'><Field.OptionSet label={lane.label} color={lane.color} /><Text>{laneRecords.length}</Text></Flex.Row>
                    <Flex.Column fill gap={8} padding={8} overflow='auto'>
                        {laneRecords.map(record => <MachineCard key={record.getRecordId()} record={record} lanes={lanes} hasFocus={record.getRecordId() === movedId}
                            onOpen={() => props.onOpen(record)} onMove={condition => { move(record, condition) }} />)}
                    </Flex.Column>
                </Flex.Column>
            })}
        </Flex.Row>
        <LoadingOverlay.Root isLoading={provider.isLoading()} />
    </Flex.Row>
}
