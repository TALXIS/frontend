import React from 'react'
import { DefaultButton, Toggle } from '@fluentui/react'
import { FitRow, useCompact } from '@talxis/frontend'

const Command = (props: { icon: string; text: string; onClick?: () => void }) => {
    const isCompact = useCompact()
    return <DefaultButton iconProps={{ iconName: props.icon }} text={isCompact ? undefined : props.text} title={props.text} onClick={props.onClick} styles={isCompact ? { root: { minWidth: 32, padding: 0 } } : undefined} />
}

const GridExample = () => {
    const [isExportShown, setIsExportShown] = React.useState(true)

    return <>
        <Toggle label='Export' inlineLabel checked={isExportShown} onChange={(_, checked) => setIsExportShown(!!checked)} />
        <FitRow.Root>
            <FitRow.Item><Command icon='Add' text='New' /></FitRow.Item>
            <FitRow.Item><Command icon='Edit' text='Edit' /></FitRow.Item>
            {isExportShown && <FitRow.Item><Command icon='Download' text='Export to a file' /></FitRow.Item>}
        </FitRow.Root>
    </>
}
