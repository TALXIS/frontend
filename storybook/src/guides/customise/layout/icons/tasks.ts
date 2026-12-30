import React from 'react'

export interface ITask {
    id: number
    title: string
    isDone?: boolean
}

const TASKS: ITask[] = [
    { id: 1, title: 'Order the flowers' },
    { id: 2, title: 'Print the menus' },
    { id: 3, title: 'Ask the band about parking' },
]

/** The to-do list, and what the commands do to the selected task. */
export const useTasks = () => {
    const [tasks, setTasks] = React.useState(TASKS)
    const [selectedId, setSelectedId] = React.useState<number | undefined>(1)
    const index = tasks.findIndex(task => task.id === selectedId)
    const selected = tasks[index]

    const insertAt = (position: number, task: Omit<ITask, 'id'>) => {
        const id = Math.max(0, ...tasks.map(other => other.id)) + 1
        setTasks([...tasks.slice(0, position), { ...task, id }, ...tasks.slice(position)])
        setSelectedId(id)
    }

    return {
        tasks,
        selected,
        select: (task: ITask) => setSelectedId(task.id),
        add: () => insertAt(tasks.length, { title: 'New task' }),
        toggleDone: () => setTasks(tasks.map(task => task === selected ? { ...task, isDone: !task.isDone } : task)),
        duplicate: () => insertAt(index + 1, selected),
        remove: () => {
            const rest = tasks.filter(task => task !== selected)
            setTasks(rest)
            setSelectedId((rest[index] ?? rest[index - 1])?.id)
        },
    }
}
