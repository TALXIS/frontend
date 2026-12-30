import React from 'react'
import { Field, Flex } from '@talxis/frontend'
import { ChoiceGroup, DefaultButton, MessageBar, MessageBarType, mergeStyleSets, PrimaryButton, Slider, TextField, Toggle } from '@fluentui/react'

const styles = mergeStyleSets({
    root: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 24 },
})

const PRIORITIES = [{ key: 'low', text: 'Low' }, { key: 'high', text: 'High' }]

export const Controls = () => <div className={styles.root}>
    <Flex.Column gap={12}>
        <Flex.Row gap={8}>
            <PrimaryButton text='Send offer' iconProps={{ iconName: 'Send' }} />
            <DefaultButton text='Save draft' />
        </Flex.Row>
        <MessageBar messageBarType={MessageBarType.success}>The offer reads well.</MessageBar>
        <Flex.Row gap={8}>
            <Field.OptionSet label='New' color='#0f6cbd' />
            <Field.OptionSet label='Won' color='#107c10' />
            <Field.OptionSet label='At risk' color='#d13438' />
        </Flex.Row>
    </Flex.Column>
    <Flex.Column gap={12}>
        <TextField label='Customer' defaultValue='Tailspin Toys' />
        <Slider label='Discount' min={0} max={50} defaultValue={15} valueFormat={value => `${value}%`} />
    </Flex.Column>
    <Flex.Column gap={12}>
        <Toggle label='Follow up by phone' defaultChecked onText='Yes' offText='No' styles={{ root: { marginBottom: 0 } }} />
        <ChoiceGroup label='Priority' defaultSelectedKey='high' options={PRIORITIES} />
        <Field.Progress percent={62} text='62%' />
    </Flex.Column>
</div>
