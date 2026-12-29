import { useRef } from "react";
import { useEventEmitter, useRerender } from "@core";
import { useLabels } from "@labels";
import { Anchor } from "../../../../adapters/anchor";
import { Popup } from "../../../../adapters/popup";
import { MapPoint } from "../../../../adapters/points";
import { useMapModule } from "../../../../adapters/root/context";
import type { IClusteringComponents, IClusteringEvents, IMapCluster } from "../../Clustering";
import { CLUSTERING_LABELS } from "../../labels";
import { ClusteringUi } from "../../ui";

/** Props for `Map.Clustering.Cluster`. */
export interface IClusterProps {
    cluster: IMapCluster;
    components?: IClusteringComponents;
}

/** Draws one cluster's badge, and its popup while that is open. */
export const Cluster = (props: IClusterProps) => {
    const { cluster } = props;
    const { container, badge, popup } = props.components ?? {};
    const clustering = useMapModule('clustering');
    const labels = useLabels(CLUSTERING_LABELS);
    const { rerender } = useRerender();
    useEventEmitter<IClusteringEvents>(clustering.events, 'onOpenClusterChanged', rerender);
    const rootRef = useRef<HTMLDivElement>(null);
    const count = cluster.points.length;

    return <Anchor coordinates={cluster}>
        <ClusteringUi.Container rootRef={rootRef} components={container}>
            <ClusteringUi.Badge count={count} label={labels.get('clustering.records', { count })} points={cluster.points} onClick={() => clustering.openCluster(cluster)} components={badge} />
        </ClusteringUi.Container>
        {clustering.getOpenCluster() === cluster && <ClusteringUi.Popup anchor={rootRef} onDismiss={() => clustering.closeCluster()} components={popup}>
            {cluster.points.map(point => <MapPoint key={point.id} point={point}>
                {() => <ClusteringUi.Popup.Item components={popup?.item}><Popup components={popup?.record} /></ClusteringUi.Popup.Item>}
            </MapPoint>)}
        </ClusteringUi.Popup>}
    </Anchor>;
};
