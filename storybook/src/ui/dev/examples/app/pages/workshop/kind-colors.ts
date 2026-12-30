import type { IGanttModule } from '@talxis/frontend'
import { KIND_COLORS } from '../../data/columns'

declare module '@talxis/frontend' {
    interface IGanttModuleMap { toolyardKindColors: void }
}

/** Colours each bar by the kind of its job. */
export const kindColorsModule: IGanttModule<'toolyardKindColors'> = {
    name: 'toolyardKindColors',
    onLoad: gantt => {
        gantt.tasks.hooks.task.add((task, { record }) => {
            task.color = KIND_COLORS[Number(record.getValue('kind'))]
        })
    },
}
