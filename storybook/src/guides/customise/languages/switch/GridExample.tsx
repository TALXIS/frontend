import React from 'react'
import { App, Flex } from '@talxis/frontend'
import { DeliveryForm } from './DeliveryForm'
import { LanguagePicker } from './LanguagePicker'
import { LANGUAGES } from './languages'
import { OrderList } from './OrderList'

const GridExample = () => {
    const [language, setLanguage] = React.useState(LANGUAGES[1])

    return <>
        <LanguagePicker language={language} onChange={setLanguage} />
        <App height='auto' userSettings={{ lcid: language.lcid, formatInfoCultureName: language.culture }} labels={{ labels: language.labels }}>
            {/* a control keeps the words it has drawn until it mounts again */}
            <Flex.Row key={language.key} wrap gap={16} padding='12px 0 0'>
                <Flex.Fill grow={2} minWidth={520}><OrderList language={language} /></Flex.Fill>
                <Flex.Fill minWidth={280}><DeliveryForm language={language} /></Flex.Fill>
            </Flex.Row>
        </App>
    </>
}
