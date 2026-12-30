import { Children, isValidElement } from "react";
import { FitRow } from "@ui";

//a function: `FitRow.Root` takes the items themselves, not a component that draws them
export const toRegionItems = (children: React.ReactNode) => Children.toArray(children)
    .map((child, index) => <FitRow.Item key={isValidElement(child) ? child.key : index}>{child}</FitRow.Item>);
