import React from 'react'
import { mergeStyles } from '@fluentui/react'
import { getTintColors, useTheme } from '@talxis/frontend'

export interface INoteFormat {
    size: number
    isBold?: boolean
    isItalic?: boolean
    isHighlighted?: boolean
}

/** A line of text, drawn the way the commands set it. */
export const Note = (props: { format: INoteFormat; children: string }) => {
    const { size, isBold, isItalic, isHighlighted } = props.format
    const marker = getTintColors('#ffb900', useTheme(), 'strong')
    const className = mergeStyles({
        fontSize: size,
        lineHeight: '1.5',
        fontWeight: isBold ? 700 : 400,
        fontStyle: isItalic ? 'italic' : 'normal',
        ...(isHighlighted ? { background: marker.background, color: marker.text } : {}),
    })

    return <span className={className}>{props.children}</span>
}
