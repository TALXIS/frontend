import { Children, isValidElement } from "react";
import { FitRowItem } from "./item";

/** Puts each child that is no `FitRow.Item` in one, for a row whose children are not its own to choose. */
export const toFitRowItems = (children: React.ReactNode) => Children.toArray(children)
    .map((child, index) => isValidElement(child) && child.type === FitRowItem ? child : <FitRowItem key={isValidElement(child) ? child.key : index}>{child}</FitRowItem>);
