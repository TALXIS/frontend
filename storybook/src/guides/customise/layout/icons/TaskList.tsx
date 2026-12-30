import React from 'react'
import { CommandBarButton, mergeStyleSets, Stack } from '@fluentui/react'
import { ITask } from './tasks'

const styles = mergeStyleSets({
    list: { paddingTop: 12 },
    done: { textDecoration: 'line-through' },
})

interface ITaskListProps {
    tasks: ITask[]
    selected?: ITask
    onSelect: (task: ITask) => void
}

export const TaskList = (props: ITaskListProps) => <Stack className={styles.list}>
    {props.tasks.map(task => <CommandBarButton
        key={task.id}
        toggle
        checked={task === props.selected}
        styles={{ root: { height: 36 }, flexContainer: { justifyContent: 'flex-start' } }}
        iconProps={{ iconName: task.isDone ? 'CompletedSolid' : 'CircleRing' }}
        onClick={() => props.onSelect(task)}>
        <span className={task.isDone ? styles.done : undefined}>{task.title}</span>
    </CommandBarButton>)}
</Stack>
