import { Children, isValidElement } from "react";
import { ResponsiveRowItem } from "./ResponsiveRowItem";

/** Wraps each child in a box of its own, so the row can hide them one by one. */
export const ResponsiveRowItems = (props: { children?: React.ReactNode }) => <>
    {Children.toArray(props.children).map((child, index) => <ResponsiveRowItem key={isValidElement(child) ? child.key : index}>{child}</ResponsiveRowItem>)}
</>;
