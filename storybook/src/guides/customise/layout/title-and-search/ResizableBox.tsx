import React from 'react'
import { mergeStyleSets, Slider, Stack } from '@fluentui/react'
import { ITheme, useTheme } from '@talxis/frontend'

const getStyles = (theme: ITheme) => mergeStyleSets({
    slider: { maxWidth: 400 },
    //its border and padding stay outside the width the slider shows
    box: { boxSizing: 'content-box', maxWidth: 'calc(100% - 26px)', padding: 12, border: `1px solid ${theme.semanticColors.bodyDivider}`, borderRadius: 4 },
})

interface IResizableBoxProps {
    min: number
    max: number
    children: React.ReactNode
}

/** A box with a slider for its width. */
export const ResizableBox = (props: IResizableBoxProps) => {
    const { min, max, children } = props
    const [width, setWidth] = React.useState(max)
    const theme = useTheme()
    const styles = React.useMemo(() => getStyles(theme), [theme])

    return <Stack tokens={{ childrenGap: 16 }}>
        <Slider label='Width' className={styles.slider} min={min} max={max} step={10} value={width} onChange={setWidth} valueFormat={value => `${value} px`} />
        <div className={styles.box} style={{ width }}>{children}</div>
    </Stack>
}
