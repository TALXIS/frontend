import type { ICardBodyComponents } from "@controls/card";
import type { IFieldListComponents, IFieldValueComponents } from "@ui";
import type { IPopupContentComponents } from "../../ui/popup/content";
import type { IPopupHeaderComponents } from "./header";

/** The replaceable pieces of the default popup, by the part they belong to. */
export interface IPopupRendererComponents {
    header?: IPopupHeaderComponents;
    body?: Partial<ICardBodyComponents>;
    fieldList?: Partial<IFieldListComponents>;
    /** Every column's field. */
    field?: Partial<IFieldValueComponents>;
}

/** A point's popup content: the whole of it, or the default's parts. */
export interface IPopupComponents extends IPopupRendererComponents, Partial<IPopupContentComponents> { }
