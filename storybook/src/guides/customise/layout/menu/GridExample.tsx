import React from 'react'
import { Text } from '@fluentui/react'
import { CommandBar, FitRow } from '@talxis/frontend'
import { INoteFormat, Note } from './Note'
import { ResizableBox } from './ResizableBox'

const GridExample = () => {
    const [format, setFormat] = React.useState<INoteFormat>({ size: 16 })
    const change = (changes: Partial<INoteFormat>) => setFormat({ ...format, ...changes })

    return <ResizableBox min={200} max={720}>
        <FitRow.Root>
            <FitRow.Item minWidth={80}>
                <Text nowrap styles={{ root: { fontWeight: 600 } }}>Team day in Brno: what to bring</Text>
            </FitRow.Item>
            <FitRow.Item fill minWidth={44}>
                <CommandBar
                    overflowButtonProps={{ ariaLabel: 'More commands' }}
                    items={[
                        { key: 'bold', text: 'Bold', iconProps: { iconName: 'Bold' }, canCheck: true, checked: !!format.isBold, onClick: () => change({ isBold: !format.isBold }) },
                        { key: 'italic', text: 'Italic', iconProps: { iconName: 'Italic' }, canCheck: true, checked: !!format.isItalic, onClick: () => change({ isItalic: !format.isItalic }) },
                        { key: 'larger', text: 'Larger', iconProps: { iconName: 'FontIncrease' }, disabled: format.size >= 28, onClick: () => change({ size: format.size + 4 }) },
                        { key: 'smaller', text: 'Smaller', iconProps: { iconName: 'FontDecrease' }, disabled: format.size <= 12, onClick: () => change({ size: format.size - 4 }) },
                        { key: 'highlight', text: 'Highlight', iconProps: { iconName: 'Highlight' }, canCheck: true, checked: !!format.isHighlighted, onClick: () => change({ isHighlighted: !format.isHighlighted }) },
                    ]} />
            </FitRow.Item>
        </FitRow.Root>
        <Note format={format}>Good shoes, a rain jacket and your train ticket. Lunch is on us.</Note>
    </ResizableBox>
}
