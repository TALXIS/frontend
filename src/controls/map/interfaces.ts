import type { ReactNode } from "react";
import type { IHookPoint, IRuntimeModule, IServiceLocator } from "@core";
import type { IMap } from "./runtime/MapRuntime";
import type { IMapView, IMapViewRequest } from "./runtime/Viewport";
import type { IMapComponents } from "./Map";

export interface IMapPoint {
    latitude: number;
    longitude: number;
}

export interface IMapBounds {
    north: number;
    south: number;
    east: number;
    west: number;
}

/** The columns a pin's position comes from. */
export interface IMapFieldMapping {
    latitude: string;
    longitude: string;
}

/** An element a library holds at a point. */
export interface IMapAttachedElement {
    setPoint(point: IMapPoint): void;
    detach(): void;
}

/** A line as a library draws it. */
export interface IMapLine {
    /** Where the line goes, in order. */
    points: IMapPoint[];
    /** A CSS colour, by hex or `rgb()`. */
    color: string;
    /** The line's width in pixels. */
    weight: number;
}

/** A line a library has drawn. */
export interface IMapAttachedLine {
    /** Redraws it with new points, colour or width. */
    setLine(line: IMapLine): void;
    /** Takes it off the map. */
    detach(): void;
}

/** How far out and how close the user can zoom; the library's own limits where left out. */
export interface IMapZoom {
    min?: number;
    max?: number;
}

/** What draws the map: Google Maps, Leaflet or a library of your own, loaded as the `library` module. */
export interface IMapLibrary {
    /** The library's own map, once its adapter has drawn it. */
    getInstance(): unknown;
    /** What the map shows now; `undefined` until it is drawn. */
    getView(): IMapView | undefined;
    /** Moves the map; does nothing until it is drawn. */
    setView(view: IMapViewRequest): void;
    /** Holds an element of no size at the point, under the pins. */
    attachElement(element: HTMLElement, point: IMapPoint): IMapAttachedElement;
    /** Draws a line through the points, under the pins; clicks pass through it. */
    attachLine(line: IMapLine): IMapAttachedLine;
}

/** The instances the map's modules return, by name; extend it for a module of your own. */
export interface IMapModuleMap {
    library: IMapLibrary;
}

/** A feature the map loads on every mount; the map needs one named `library`. */
export interface IMapModule<TName extends keyof IMapModuleMap = keyof IMapModuleMap> extends IRuntimeModule<IMapModuleMap, TName, IMap> { }

export type IMapModuleLocator = IServiceLocator<IMapModuleMap>;

/** Something a module draws on the map. */
export interface IMapSurface {
    key: string;
    /** What it draws, or `null` while the module has nothing to show. */
    onRender: () => JSX.Element | null;
}

/** A hook over what the modules draw on the map. */
export type MapSurfacesHook = (surfaces: IMapSurface[]) => void;

export interface IMapHooks {
    /** What the modules draw on the map. */
    readonly surfaces: IHookPoint<MapSurfacesHook>;
}

/** What the map's `onLoad` returns. */
export interface IMapLoadResult {
    fieldMapping: IMapFieldMapping;
    /** Where the map looks when the first load has no pins; the whole world when left out. */
    defaultView?: IMapViewRequest;
}

export interface IMapProps {
    /** Called once per mount after the map's modules have loaded, and before it is drawn. */
    onLoad: (map: IMap) => IMapLoadResult | Promise<IMapLoadResult>;
    /** The map's modules, read on every mount; one of them must be a `library`. */
    modules: IMapModule[];
    zoom?: IMapZoom;
    /** Called with the runtime of each mount, before its init; subscribe here. */
    onSetup?: (map: IMap) => void;
    /** Called once per mount when the control has loaded and is drawn. */
    onReady?: (map: IMap) => void;
    /** A length such as `'480px'`; left out, the map fills its parent. */
    height?: string;
    className?: string;
    /** Replacements for the map's slots. */
    components?: IMapComponents;
    /** Drawn in the map's box once its modules have loaded, such as the library's map. */
    children?: ReactNode;
}

declare module "@controls/dataset-control/runtime/interfaces" {
    interface IDatasetControlControlMap {
        /** The Map in the body, while one is drawn. */
        map: IMap;
    }
}
