import React from 'react'
import { Flex, Form } from '@talxis/frontend'
import { DefaultButton, PrimaryButton, Text } from '@fluentui/react'

export const StepTabs = (props: React.ComponentProps<typeof Form.Ui.Tabs.Pivot>) => {
    const index = props.tabs.findIndex(tab => tab.id === props.selectedTabId)
    const goTo = (step: number) => props.onSelect(props.tabs[step].id)

    return <>
        <Form.Ui.Tabs.Pivot {...props} tabs={props.tabs.map((tab, i) => ({ ...tab, label: `${i + 1}. ${tab.label}` }))} />
        <Flex.Row gap={8} padding='12px 0 0' align='center'>
            <Text styles={{ root: { flexGrow: 1 } }}>Step {index + 1} of {props.tabs.length}</Text>
            <DefaultButton text='Back' disabled={index === 0} onClick={() => goTo(index - 1)} />
            <PrimaryButton text='Next' disabled={index === props.tabs.length - 1} onClick={() => goTo(index + 1)} />
        </Flex.Row>
    </>
}
