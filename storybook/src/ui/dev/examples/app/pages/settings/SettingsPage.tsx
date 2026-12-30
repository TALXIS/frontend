import React from 'react'
import { ChoiceGroup, Dropdown, mergeStyles, Text, Toggle } from '@fluentui/react'
import { Card, Flex, mixColors, useTheme } from '@talxis/frontend'
import { BRANCHES } from '../../data/columns'
import { useAppLabels, type Language } from '../../labels'
import { useSettings } from '../../settings'

const LENGTHS = [1, 3, 7, 14, 30]
//each language in its own words
const LANGUAGE_NAMES: { key: Language; text: string }[] = [{ key: 'en', text: 'English' }, { key: 'cs', text: 'Čeština' }]

const PAGE_CLASS = mergeStyles({ maxWidth: 640 })
const FIELD_CLASS = mergeStyles({ width: 240 })

const LANGUAGE_TITLE_ID = 'toolyard-language'

const Section = (props: { title: string; titleId?: string; children: React.ReactNode }) => <Card.Root>
    <Card.Header><Card.Title><span id={props.titleId}>{props.title}</span></Card.Title></Card.Header>
    <Card.Body><Flex.Column gap={12} align='start'>{props.children}</Flex.Column></Card.Body>
</Card.Root>

const Hint = (props: { children: React.ReactNode }) => {
    const { bodyText, bodyBackground } = useTheme().semanticColors
    const hintClass = React.useMemo(() => mergeStyles({ color: mixColors(bodyText, bodyBackground, 0.7) }), [bodyText, bodyBackground])
    return <Text variant='small' className={hintClass}>{props.children}</Text>
}

export const SettingsPage = () => {
    const labels = useAppLabels()
    const { settings, onChange } = useSettings()

    return <Flex.Root overflow='auto' padding={24}>
        <Flex.Column gap={16} className={PAGE_CLASS}>
            <Text as='h1' variant='xLarge'>{labels.get('nav.settings')}</Text>
            <Section title={labels.get('settings.appearance')}>
                <Toggle label={labels.get('settings.dark')} inlineLabel checked={settings.isDark} onChange={(_event, checked) => onChange({ isDark: !!checked })} />
                <Toggle label={labels.get('settings.compact')} inlineLabel checked={settings.isCompactRows} onChange={(_event, checked) => onChange({ isCompactRows: !!checked })} />
            </Section>
            <Section title={labels.get('settings.language')} titleId={LANGUAGE_TITLE_ID}>
                <ChoiceGroup ariaLabelledBy={LANGUAGE_TITLE_ID} selectedKey={settings.language} options={LANGUAGE_NAMES}
                    onChange={(_event, option) => {
                        const language = LANGUAGE_NAMES.find(({ key }) => key === option?.key)
                        if (language) onChange({ language: language.key })
                    }} />
                <Hint>{labels.get('settings.languageHint')}</Hint>
            </Section>
            <Section title={labels.get('settings.rentals')}>
                <Flex.Column gap={4}>
                    <Dropdown label={labels.get('settings.homeBranch')} className={FIELD_CLASS} selectedKey={settings.homeBranch}
                        options={BRANCHES.map(branch => ({ key: branch, text: labels.get(`branch.${branch}`) }))}
                        onChange={(_event, option) => { if (option) onChange({ homeBranch: Number(option.key) }) }} />
                    <Hint>{labels.get('settings.homeBranchHint')}</Hint>
                </Flex.Column>
                <Flex.Column gap={4}>
                    <Dropdown label={labels.get('settings.rentalDays')} className={FIELD_CLASS} selectedKey={settings.rentalDays}
                        options={LENGTHS.map(count => ({ key: count, text: labels.get('app.days', { count }) }))}
                        onChange={(_event, option) => { if (option) onChange({ rentalDays: Number(option.key) }) }} />
                    <Hint>{labels.get('settings.rentalDaysHint')}</Hint>
                </Flex.Column>
            </Section>
        </Flex.Column>
    </Flex.Root>
}
