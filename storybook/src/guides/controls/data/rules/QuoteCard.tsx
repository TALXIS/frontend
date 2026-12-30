import React from 'react'
import { MessageBar, MessageBarType, Slider, Text } from '@fluentui/react'
import { Card, Flex, useDataProviderEvents } from '@talxis/frontend'

export const QuoteCard = () => {
    const provider = useDataProviderEvents(['onRecordsSelected', 'onRecordColumnValueChanged'])
    const quote = provider.getRecordsMap()[provider.getSelectedRecordIds()[0]]
    if (!quote) {
        return <Text>Pick a quote in the list.</Text>
    }
    const problem = quote.getFields().map(field => field.isValid()).find(result => result.error)

    return <Card.Root>
        <Card.Header>
            <Card.Header.Start><Card.Title>{`Quote for ${quote.getFormattedValue('customer')}`}</Card.Title></Card.Header.Start>
        </Card.Header>
        <Card.Body>
            <Flex.Column gap={12}>
                <Slider label='Discount' max={50} value={Number(quote.getValue('discount'))} valueFormat={value => `${value}%`} onChange={value => quote.setValue('discount', value)} />
                <Text variant='xLarge'>{quote.getFormattedValue('total')}</Text>
                <MessageBar messageBarType={problem ? MessageBarType.error : MessageBarType.success}>{problem?.errorMessage ?? 'Ready to send.'}</MessageBar>
            </Flex.Column>
        </Card.Body>
    </Card.Root>
}
