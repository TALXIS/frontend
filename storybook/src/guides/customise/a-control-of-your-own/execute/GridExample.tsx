import React from 'react'
import { Card, Flex, RuntimeHost, usePcfContext, useRerender, useRuntime } from '@talxis/frontend'
import { PrimaryButton, Separator, Text } from '@fluentui/react'
import { InvoiceRuntime } from './InvoiceRuntime'

const Invoice = () => {
    const runtime = useRuntime<InvoiceRuntime>()
    const { formatting } = usePcfContext()
    const { rerender } = useRerender()
    const invoice = runtime.getInvoice()
    const total = invoice.lines.reduce((sum, line) => sum + line.amount, 0)

    const approve = async () => {
        await runtime.approve()
        rerender()
    }

    return <Flex.Column gap={12}>
        <RuntimeHost.NotificationBar />
        <Text variant='mediumPlus'>{invoice.supplier}</Text>
        {invoice.lines.map(line => <Flex.Row key={line.text} justify='space-between'>
            <Text>{line.text}</Text>
            <Text>{formatting.formatCurrency(line.amount, 0)}</Text>
        </Flex.Row>)}
        <Separator />
        <Flex.Row align='center' justify='space-between'>
            <Text variant='xLarge' style={{ fontWeight: 600 }}>{formatting.formatCurrency(total, 0)}</Text>
            <PrimaryButton text={runtime.isApproved() ? 'Approved' : 'Approve'} iconProps={{ iconName: runtime.isApproved() ? 'CheckMark' : 'Money' }} disabled={runtime.isApproved()} onClick={approve} />
        </Flex.Row>
    </Flex.Column>
}

const GridExample = () => {
    const { formatting } = usePcfContext()

    const onReady = (runtime: InvoiceRuntime) => {
        const due = formatting.formatDateLongAbbreviated(runtime.getInvoice().due)
        runtime.notifications.add({ id: 'due', text: `Due ${due}: approve it to pay on time.`, level: 'WARNING' })
    }

    return <Card.Root>
        <Card.Header>
            <Card.Header.Start>
                <Card.Title>Invoice INV-2093</Card.Title>
            </Card.Header.Start>
        </Card.Header>
        <Card.Body>
            <div style={{ minHeight: 220 }}>
                <RuntimeHost.Root createRuntime={() => new InvoiceRuntime()} onReady={onReady}>
                    <Invoice />
                </RuntimeHost.Root>
            </div>
        </Card.Body>
    </Card.Root>
}
