import { Fragment } from "react";
import { useProvideService } from "@core";
import { useDatasetControl } from "@controls/dataset-control/adapters/root";
import { useRuntime } from "@controls/runtime-host";
import type { IMapProps } from "../../interfaces";
import type { MapRuntime } from "../../runtime/MapRuntime";
import { MapContext } from "./context";

export const MapMount = (props: IMapProps) => {
    const runtime = useRuntime<MapRuntime>();
    useProvideService(useDatasetControl().controls, 'map', runtime);
    const isReady = runtime.lifecycle.getStatus() === 'ready';
    return <MapContext.Provider value={runtime}>
        {props.children}
        {isReady && runtime.getSurfaces().map(surface => <Fragment key={surface.key}>{surface.onRender()}</Fragment>)}
    </MapContext.Provider>;
};
