import React from 'react'
import { ChoiceGroup, css, ITheme, mergeStyleSets, Text } from '@fluentui/react'
import { Flex, getFlexStyles, useDataProviderEvents, useTheme } from '@talxis/frontend'
import { IRecord } from '@talxis/frontend/data'
import { getColumns, GROUPINGS } from './deals'

const getStyles = (theme: ITheme) => mergeStyleSets({
    bar: {
        display: 'grid',
        gridTemplateColumns: '110px minmax(0, 1fr) 80px',
        alignItems: 'center',
        gap: 12,
        width: '100%',
        padding: '6px 0',
        border: 0,
        background: 'none',
        color: 'inherit',
        font: 'inherit',
        textAlign: 'left',
        cursor: 'pointer',
        ':hover $fill': {
            background: theme.palette.themeDark,
        },
    },
    fill: {
        height: 28,
        borderRadius: 4,
        background: theme.palette.themePrimary,
        transition: 'width 300ms',
    },
    opened: {
        background: theme.palette.themeDarker,
    },
    value: {
        textAlign: 'right',
    },
})

const getSum = (group: IRecord) => Number(group.getValue('value_sum'))

export const SalesDashboard = () => {
    const provider = useDataProviderEvents(['onNewDataLoaded'])
    const theme = useTheme()
    const styles = React.useMemo(() => getStyles(theme), [theme])
    const [groupBy, setGroupBy] = React.useState('region')
    const [opened, setOpened] = React.useState<{ name: string; deals: IRecord[] }>()
    //one record for each group
    const groups = [...provider.getRecords()].sort((a, b) => getSum(b) - getSum(a))
    const getName = (group: IRecord) => group.getFormattedValue(`${groupBy}_group`) ?? ''

    const regroup = async (columnName: string) => {
        provider.setColumns(getColumns(columnName))
        await provider.refresh()
        setGroupBy(columnName)
        setOpened(undefined)
    }

    const open = async (group: IRecord) => {
        const deals = await provider.createGroupedRecordDataProvider(group).refresh()
        setOpened({ name: getName(group), deals })
    }

    return <Flex.Column gap={16}>
        <ChoiceGroup label='Sales by' selectedKey={groupBy} options={GROUPINGS} onChange={(_, option) => option && regroup(option.key)} styles={{ flexContainer: getFlexStyles({ direction: 'row', wrap: true, gap: 16 }) }} />
        <Flex.Row wrap gap={32}>
            <Flex.Fill grow={3} minWidth={320}>
                {groups.map(group => <button key={group.getRecordId()} type='button' className={styles.bar} onClick={() => open(group)}>
                    <Text>{getName(group)}</Text>
                    <div className={css(styles.fill, getName(group) === opened?.name && styles.opened)} style={{ width: `${100 * getSum(group) / getSum(groups[0])}%` }} />
                    <Text className={styles.value}>{group.getFormattedValue('value_sum')}</Text>
                </button>)}
            </Flex.Fill>
            <Flex.Fill grow={2} minWidth={260}>
                <Text block variant='mediumPlus' styles={{ root: { padding: '8px 0' } }}>{opened ? `${opened.name}: the 5 biggest of ${opened.deals.length} deals` : 'Pick a bar to see its biggest deals'}</Text>
                {opened?.deals.slice(0, 5).map(deal => <Flex.Row key={deal.getRecordId()} padding='4px 0' justify='space-between'>
                    <Text>{deal.getFormattedValue('customer')}</Text>
                    <Text>{deal.getFormattedValue('value')}</Text>
                </Flex.Row>)}
            </Flex.Fill>
        </Flex.Row>
    </Flex.Column>
}
