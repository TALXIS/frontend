import { IPopupComponents } from "./components";
import { PopupRenderer } from "./renderer";
import { MapUi } from "../../ui";
import { PopupHeader } from "./header";
import { FieldList } from "./field-list";
import { PopupField } from "./field";

/** Props for `Map.Popup`. */
export interface IPopupProps {
    components?: IPopupComponents;
}

const PopupRoot = (props: IPopupProps) => <MapUi.Popup.Content components={props.components}>
    <PopupRenderer components={props.components} />
</MapUi.Popup.Content>;

/** What a point's popup shows: the default popup, unless its slots replace it. */
export const Popup = Object.assign(PopupRoot, {
    /** The default popup, built from the parts below. */
    Renderer: PopupRenderer,
    /** The record's name, with its status beside it. */
    Header: PopupHeader,
    /** Holds the fields, one under another. */
    FieldList,
    /** Any column of the record. */
    Field: PopupField,
});
