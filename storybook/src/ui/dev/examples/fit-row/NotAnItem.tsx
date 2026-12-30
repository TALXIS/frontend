import React from 'react'
import { DefaultButton } from '@fluentui/react'
import { FitRow } from '@talxis/frontend'

const GridExample = () => <FitRow.Root>
    <FitRow.Item><DefaultButton text='In an item' /></FitRow.Item>
    <DefaultButton text='Not in an item' />
</FitRow.Root>
