import { Children, isValidElement } from "react";
import { FitRowItem } from "./item";

/** Puts each child in a `FitRow.Item`, for a row whose children are not its own to choose. */
export const toFitRowItems = (children: React.ReactNode) => Children.toArray(children)
    .map((child, index) => <FitRowItem key={isValidElement(child) ? child.key : index}>{child}</FitRowItem>);
