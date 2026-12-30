import React from 'react'
import { DefaultButton, SearchBox, Text } from '@fluentui/react'
import { Flex, FitRow } from '@talxis/frontend'

const GridExample = () => <FitRow.Root>
    <FitRow.Item><Flex.Shrink minWidth={80}><Text nowrap>Orders waiting for approval</Text></Flex.Shrink></FitRow.Item>
    <FitRow.Item><Flex.Fill minWidth={120}><SearchBox placeholder='Search' /></Flex.Fill></FitRow.Item>
    <FitRow.Item><DefaultButton text='New' /></FitRow.Item>
</FitRow.Root>
