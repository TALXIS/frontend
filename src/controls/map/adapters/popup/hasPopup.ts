import type { IPoint } from "../../interfaces";
import type { IPopupComponents } from "./components";

//the default popup shows the record's name and columns
export const hasPopup = (point: IPoint, components?: IPopupComponents): boolean => !!point.getRecord() || !!components?.onRender;
