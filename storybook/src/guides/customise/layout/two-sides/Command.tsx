import React from 'react'
import { DefaultButton } from '@fluentui/react'
import { useCompact } from '@talxis/frontend'

interface ICommandProps {
    iconName: string
    text: string
    disabled?: boolean
    onClick: () => void
}

/** A button that is only its icon when the row runs out of room. */
export const Command = (props: ICommandProps) => {
    const { iconName, text, disabled, onClick } = props
    const isCompact = useCompact()

    return <DefaultButton
        iconProps={{ iconName }}
        text={isCompact ? undefined : text}
        title={text}
        ariaLabel={text}
        disabled={disabled}
        onClick={onClick}
        styles={isCompact ? { root: { minWidth: 32, padding: 0 } } : undefined} />
}
