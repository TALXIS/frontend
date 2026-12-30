import { Children, isValidElement } from "react";
import { FitRowItem } from "./item";

/** Puts each child in a `FitRow.Item`, unless it is of a `kept` type. */
export const toFitRowItems = (children: React.ReactNode, kept: React.ElementType[] = [FitRowItem]) => Children.toArray(children)
    .map((child, index) => isValidElement(child) && kept.includes(child.type as React.ElementType) ? child : <FitRowItem key={isValidElement(child) ? child.key : index}>{child}</FitRowItem>);
