import type { ReactNode } from "react";
import { IMapComponents, MapRoot } from "../../Map";
import type { IMapModule, IMapProps } from "../../interfaces";
import { ILeafletComponents, LeafletAdapter } from "./adapters/map";
import { createLeafletModule } from "./createLeafletModule";

/** Props for `Map.Leaflet`. */
export interface ILeafletProps extends Omit<IMapProps, 'modules' | 'components' | 'children'> {
    /** The tile URL template; OpenStreetMap's by default. */
    tileUrl?: string;
    /** The attribution the tiles require; OpenStreetMap's by default. */
    attribution?: string;
    /** The closest zoom the tiles are served at; 18 by default. */
    maxZoom?: number;
    /** Further modules, loaded after Leaflet; read on every mount. */
    modules?: IMapModule[];
    /** Drawn in the map's box under the library's map. */
    children?: ReactNode;
    /** Replacements for the map's slots, its pins' and their popups'. */
    components?: IMapComponents & ILeafletComponents;
}

/** A `Map` drawn with Leaflet, over OpenStreetMap tiles unless told otherwise; import Leaflet's CSS in your app. */
export const LeafletRoot = (props: ILeafletProps) => {
    const { tileUrl, attribution, maxZoom, modules, components, children, ...mapProps } = props;
    const { map, marker, ...mapComponents } = components ?? {};
    const library = createLeafletModule({ tileUrl, attribution, maxZoom });
    //the library is set up as the map mounts, so new library props mount it again
    return <MapRoot key={`${tileUrl ?? ''}|${attribution ?? ''}|${maxZoom ?? ''}`} {...mapProps} components={mapComponents} modules={[library, ...modules ?? []]}>
        <LeafletAdapter components={{ map, marker }} />
        {children}
    </MapRoot>;
};
