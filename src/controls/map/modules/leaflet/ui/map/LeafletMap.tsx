import { css } from "@fluentui/react";
import { ReactNode, useMemo } from 'react';
import type { ICoordinates } from '../../../../interfaces';
import { ILeafletMapComponents, LeafletMapComponents } from './components';
import { getLeafletMapStyles } from './styles';
import { MapContainer } from "./container";
import { TileLayer } from "./tile-layer";

/** Props for the Leaflet map, as plain UI. */
export interface ILeafletMapProps {
    tileUrl: string;
    attribution: string;
    minZoom?: number;
    /** Set it no higher than the tiles are served at; 18 by default. */
    maxZoom?: number;
    /** Where the view starts. */
    defaultCenter: ICoordinates;
    defaultZoom: number;
    /** Drawn inside the Leaflet map, where its hooks work. */
    children?: ReactNode;
    className?: string;
    /** Replacements for its slots. */
    components?: Partial<ILeafletMapComponents>;
}

//Leaflet takes an undefined maxZoom as no limit
const DEFAULT_MAX_ZOOM = 18;

const LeafletMapRoot = (props: ILeafletMapProps) => {
    const components = { ...LeafletMapComponents, ...props.components };
    const styles = useMemo(() => getLeafletMapStyles(), []);
    return components.onRender({
        className: css(styles.map, props.className),
        center: props.defaultCenter,
        zoom: props.defaultZoom,
        minZoom: props.minZoom,
        maxZoom: props.maxZoom,
        children: <>
            {components.onRenderTileLayer({ url: props.tileUrl, attribution: props.attribution, maxZoom: props.maxZoom ?? DEFAULT_MAX_ZOOM })}
            {props.children}
        </>,
    });
};

/** A Leaflet map over a tile layer; it needs the module, or Leaflet's CSS imported by the app. */
export const LeafletMap = Object.assign(LeafletMapRoot, {
    /** The react-leaflet map container. */
    Container: MapContainer,
    /** The tiles under the pins. */
    TileLayer,
});
