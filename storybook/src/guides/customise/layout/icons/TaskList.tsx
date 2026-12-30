import React from 'react'
import { Flex } from '@talxis/frontend'
import { CommandBarButton, mergeStyleSets } from '@fluentui/react'
import { ITask } from './tasks'

const styles = mergeStyleSets({
    done: { textDecoration: 'line-through' },
})

interface ITaskListProps {
    tasks: ITask[]
    selected?: ITask
    onSelect: (task: ITask) => void
}

export const TaskList = (props: ITaskListProps) => <Flex.Column padding='12px 0 0'>
    {props.tasks.map(task => <CommandBarButton
        key={task.id}
        toggle
        checked={task === props.selected}
        styles={{ root: { height: 36 }, flexContainer: { justifyContent: 'flex-start' } }}
        iconProps={{ iconName: task.isDone ? 'CompletedSolid' : 'CircleRing' }}
        onClick={() => props.onSelect(task)}>
        <span className={task.isDone ? styles.done : undefined}>{task.title}</span>
    </CommandBarButton>)}
</Flex.Column>
