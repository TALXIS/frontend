import { Children, isValidElement } from "react";
import { FitRowItem } from "./FitRowItem";

/** Wraps each child in a box of its own, so the row can hide them one by one. */
export const FitRowItems = (props: { children?: React.ReactNode }) => <>
    {Children.toArray(props.children).map((child, index) => <FitRowItem key={isValidElement(child) ? child.key : index}>{child}</FitRowItem>)}
</>;
