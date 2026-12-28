import { useGantt, useGanttService } from "../../../../context";
import type { ITaskDrawingComponents } from "../../TaskDrawing";
import { Gesture } from "../gesture";

export interface ILayerProps {
    components?: ITaskDrawingComponents;
}

/** Ctrl shows the date under the pointer and Ctrl+drag draws a task above that row. */
export const Layer = (props: ILayerProps) => {
    const chart = useGanttService('chart');
    const dragging = useGantt().dragging;
    return chart && dragging ? <Gesture chart={chart} dragging={dragging} components={props.components} /> : null;
};
