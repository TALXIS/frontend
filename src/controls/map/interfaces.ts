import type { ReactNode } from "react";
import type { IRecord } from "@talxis/client-libraries";
import type { IHookPoint, IRuntimeModule, IServiceLocator } from "@core";
import type { IMap } from "./runtime/MapRuntime";
import type { IMapView, IMapViewRequest } from "./runtime/Viewport";
import type { IMapComponents } from "./Map";

/** A position on the earth. */
export interface ICoordinates {
    latitude: number;
    longitude: number;
}

/** Something the map shows at a position; a moved one is a new object with the same id. */
export interface IPoint extends ICoordinates {
    /** Tells the points apart; the record's id when there is one. */
    readonly id: string;
    /** The record behind it; `undefined` when there is none. */
    getRecord(): IRecord | undefined;
}

/** A point as the map draws it. */
export interface IDrawnPoint {
    /** The point being drawn. */
    readonly point: IPoint;
    /** Draws it in place of the default, its place on the map included; set by a hook. */
    onRender?: () => JSX.Element | null;
}

export interface IMapBounds {
    north: number;
    south: number;
    east: number;
    west: number;
}

/** The columns a point's position comes from. */
export interface IMapFieldMapping {
    latitude: string;
    longitude: string;
}

/** An element a library holds at a position. */
export interface IMapAttachedElement {
    setCoordinates(coordinates: ICoordinates): void;
    detach(): void;
}

/** A line as a library draws it. */
export interface IMapLine {
    /** Where the line goes, in order. */
    points: ICoordinates[];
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
    /** The area the map shows; `undefined` until it is drawn. */
    getBounds(): IMapBounds | undefined;
    /** Moves the map; does nothing until it is drawn. */
    setView(view: IMapViewRequest): void;
    /** Holds an element of no size at the position, under the pins. */
    attachElement(element: HTMLElement, coordinates: ICoordinates): IMapAttachedElement;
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

/** A hook over the points the map draws; it adds, removes or replaces them. */
export type MapPointsHook = (points: IPoint[]) => void;

/** A hook over how the map draws a point. */
export type MapPointHook = (drawn: IDrawnPoint) => void;

export interface IMapHooks {
    /** Which points the map draws; starts with one for each record that has a position. */
    readonly points: IHookPoint<MapPointsHook>;
    /** How each point is drawn; add a hook before the map is drawn, such as in `onSetup`. */
    readonly point: IHookPoint<MapPointHook>;
    /** What the modules draw on the map. */
    readonly surfaces: IHookPoint<MapSurfacesHook>;
}

/** What the map's `onLoad` returns. */
export interface IMapLoadResult {
    fieldMapping: IMapFieldMapping;
    /** Where the map looks when the first load has no points; the whole world when left out. */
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
