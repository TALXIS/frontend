import React from 'react'
import { FitRow } from '@talxis/frontend'
import { Command } from './Command'
import { ResizableBox } from './ResizableBox'
import { TaskList } from './TaskList'
import { useTasks } from './tasks'

const GridExample = () => {
    const { tasks, selected, select, add, toggleDone, duplicate, remove } = useTasks()

    return <ResizableBox min={300} max={600}>
        <FitRow.Root>
            <FitRow.Item><Command iconName='Add' text='New' onClick={add} /></FitRow.Item>
            <FitRow.Item><Command iconName='Completed' text='Mark done' disabled={!selected} onClick={toggleDone} /></FitRow.Item>
            <FitRow.Item><Command iconName='Copy' text='Duplicate' disabled={!selected} onClick={duplicate} /></FitRow.Item>
            <FitRow.Item><Command iconName='Delete' text='Delete' disabled={!selected} onClick={remove} /></FitRow.Item>
        </FitRow.Root>
        <TaskList tasks={tasks} selected={selected} onSelect={select} />
    </ResizableBox>
}
