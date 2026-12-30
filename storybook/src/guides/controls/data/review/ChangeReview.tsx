import React from 'react'
import { DefaultButton, Icon, IconButton, ITheme, mergeStyleSets, PrimaryButton, Text } from '@fluentui/react'
import { Card, Flex, useDataProviderEvents, useTheme } from '@talxis/frontend'
import { getValueType, IRecord } from '@talxis/frontend/data'

const getStyles = (theme: ITheme) => mergeStyleSets({
    was: {
        textDecoration: 'line-through',
    },
    refusal: {
        color: theme.semanticColors.errorText,
    },
})

export const ChangeReview = () => {
    const provider = useDataProviderEvents(['onRecordColumnValueChanged', 'onAfterRecordSaved'])
    const [refusals, setRefusals] = React.useState<{ [recordId: string]: string }>({})
    const theme = useTheme()
    const styles = React.useMemo(() => getStyles(theme), [theme])
    const changed = provider.getRecords().filter(record => record.isDirty())

    const saveAll = async () => {
        const results = await provider.save()
        setRefusals(Object.fromEntries(results.filter(result => !result.success).map(result => [result.recordId, result.errors?.[0].message ?? 'Refused'])))
    }

    const renderChanges = (record: IRecord) => record.getFields().filter(field => field.isDirty()).map(field => {
        const column = field.getColumn()
        const was = provider.getFormatting().format(record.getRawData()[column.name], getValueType(column))
        return <Text key={column.name} block>
            {column.displayName}: <span className={styles.was}>{was}</span> <Icon iconName='Forward' /> <strong>{field.getFormattedValue()}</strong>
        </Text>
    })

    return <Card.Root>
        <Card.Header>
            <Card.Header.Start><Card.Title>{changed.length === 0 ? 'No unsaved changes' : `${changed.length} to review`}</Card.Title></Card.Header.Start>
        </Card.Header>
        {changed.length > 0 && <Card.Body>
            <Flex.Column gap={12}>
                {changed.map(record => <Flex.Row key={record.getRecordId()} justify='space-between'>
                    <div>
                        <Text block styles={{ root: { fontWeight: 600 } }}>{record.getFormattedValue('name')}</Text>
                        {renderChanges(record)}
                        {refusals[record.getRecordId()] && <Text block className={styles.refusal}>{refusals[record.getRecordId()]}</Text>}
                    </div>
                    <IconButton iconProps={{ iconName: 'Undo' }} title={`Undo ${record.getFormattedValue('name')}`} onClick={() => record.clearChanges()} />
                </Flex.Row>)}
            </Flex.Column>
        </Card.Body>}
        <Card.Footer>
            <Card.Footer.End>
                <PrimaryButton text='Save all' disabled={changed.length === 0} onClick={saveAll} />
                <DefaultButton text='Discard all' disabled={changed.length === 0} onClick={() => provider.clearChanges()} />
            </Card.Footer.End>
        </Card.Footer>
    </Card.Root>
}
