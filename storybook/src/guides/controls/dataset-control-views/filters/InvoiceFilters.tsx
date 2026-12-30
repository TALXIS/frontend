import React from 'react'
import { Slider, Text, Toggle } from '@fluentui/react'
import { Flex, useDataProviderEvents } from '@talxis/frontend'
import { Operators, Type } from '@talxis/frontend/data'
import { daysFromNow } from './invoices'

export const InvoiceFilters = () => {
    const provider = useDataProviderEvents(['onNewDataLoaded'])
    const [isLateOnly, setIsLateOnly] = React.useState(false)
    const [atLeast, setAtLeast] = React.useState(0)
    const total = provider.getRecords().reduce((sum, invoice) => sum + Number(invoice.getValue('amount')), 0)

    const filter = (lateOnly: boolean, amount: number) => {
        setIsLateOnly(lateOnly)
        setAtLeast(amount)
        const conditions = [{ attributeName: 'amount', conditionOperator: Operators.GreaterThanOrEqual.Value, value: String(amount) }]
        if (lateOnly) {
            conditions.push({ attributeName: 'due', conditionOperator: Operators.OnOrBefore.Value, value: daysFromNow(-1) })
        }
        provider.setFiltering({ filterOperator: Type.And.Value, conditions })
        provider.refresh()
    }

    return <Flex.Row wrap gap={32} padding='0 0 12px'>
        <Toggle label='Overdue only' onText='On' offText='Off' checked={isLateOnly} onChange={(_, checked) => filter(!!checked, atLeast)} />
        <Slider label='At least' max={10000} step={500} value={atLeast} valueFormat={amount => `$${amount.toLocaleString('en-US')}`} onChange={amount => filter(isLateOnly, amount)} styles={{ root: { width: 260 } }} />
        <Flex.Row align='center'>
            <Text variant='large'>{provider.getFormatting().formatCurrency(total)} to collect</Text>
        </Flex.Row>
    </Flex.Row>
}
