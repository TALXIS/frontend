import React from 'react'
import { DefaultButton, SearchBox, Text } from '@fluentui/react'
import { FitRow } from '@talxis/frontend'

const GridExample = () => <FitRow.Root>
    <FitRow.Item minWidth={80}><Text nowrap>Orders waiting for approval</Text></FitRow.Item>
    <FitRow.Item fill minWidth={120}><SearchBox placeholder='Search' /></FitRow.Item>
    <FitRow.Item><DefaultButton text='New' /></FitRow.Item>
</FitRow.Root>
