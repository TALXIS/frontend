import { useEventEmitter, useRerender } from "@core";
import { useMapModule } from "../../../../adapters/root/context";
import type { IPathsEvents } from "../../Paths";
import { Line } from "./line";

/** Draws a line for each path of the module. */
export const Lines = () => {
    const paths = useMapModule('paths');
    const { rerender } = useRerender();
    useEventEmitter<IPathsEvents>(paths.events, 'onPathsChanged', rerender);
    return <>{paths.getPaths().map(path => <Line key={path.id} path={path} />)}</>;
};
