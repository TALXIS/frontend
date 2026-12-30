import { ReactNode, useMemo } from 'react';
import { getClassNames } from "@core";
import { useTheme } from '@theme';
import { Flex, IFlexRenderProps } from "@ui/layout";
import type { ICoordinates } from '../../../../interfaces';
import { GoogleMapComponents, IGoogleMapComponents } from './components';
import { getGoogleMapStyles } from './styles';
import { MapContainer } from "./container";

/** Props for the Google map, as plain UI; it renders inside an `APIProvider`. */
export interface IGoogleMapProps {
    /** Where the view starts. */
    defaultCenter: ICoordinates;
    defaultZoom: number;
    minZoom?: number;
    maxZoom?: number;
    /** The Map ID from Google Cloud's Map management; Advanced Markers need one. */
    mapId: string;
    /** Drawn inside the Google map, where its hooks work. */
    children?: ReactNode;
    className?: string;
    /** Replacements for its slots. */
    components?: Partial<IGoogleMapComponents>;
}

const GoogleMapRoot = (props: IGoogleMapProps) => {
    const components = { ...GoogleMapComponents, ...props.components };
    const theme = useTheme();
    const styles = useMemo(() => getGoogleMapStyles(), []);
    const onRender = ({ className, children }: IFlexRenderProps) => components.onRender({
        className: className!,
        center: props.defaultCenter,
        zoom: props.defaultZoom,
        minZoom: props.minZoom,
        maxZoom: props.maxZoom,
        mapId: props.mapId,
        colorScheme: theme.isInverted ? 'dark' : 'light',
        children,
    });
    return <Flex.Fill className={getClassNames([styles.map, props.className])} components={{ onRender }}>{props.children}</Flex.Fill>;
};

/** A Google map without its default controls, dark on a theme with a dark background. */
export const GoogleMap = Object.assign(GoogleMapRoot, {
    Container: MapContainer,
});
