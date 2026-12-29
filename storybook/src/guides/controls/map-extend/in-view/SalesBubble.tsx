import React from 'react'
import { useMapRecord, useTheme, type ILeafletComponents } from '@talxis/frontend'

const SalesBubble = () => {
    const sales = Number(useMapRecord().getValue('sales'))
    const theme = useTheme()
    const size = 24 + sales / 70_000

    return <div style={{
        position: 'absolute',
        left: '50%',
        bottom: 0,
        width: size,
        height: size,
        transform: 'translate(-50%, 50%)',
        borderRadius: '50%',
        border: `1px solid ${theme.palette.themePrimary}`,
        background: `${theme.palette.themePrimary}33`,
        pointerEvents: 'none',
    }} />
}

export const BUBBLE_PINS: ILeafletComponents['marker'] = {
    onRender: props => <div {...props}><SalesBubble />{props.children}</div>,
}
