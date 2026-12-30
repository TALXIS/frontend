import { Children, Fragment, isValidElement } from "react";

const getChildName = (child: React.ReactNode): string => {
    if (!isValidElement(child)) {
        return `the text "${child}"`;
    }
    if (child.type === Fragment) {
        return 'a fragment';
    }
    if (typeof child.type === 'string') {
        return `<${child.type}>`;
    }
    const { displayName, name } = child.type as React.FunctionComponent;
    return displayName || name || 'another component';
};

/** Throws when `parent` was handed a child of any other type than `allowed`. */
export const assertChildren = (parent: string, children: React.ReactNode, allowed: { [name: string]: React.ElementType }) => {
    const types = Object.values(allowed);
    const other = Children.toArray(children).find(child => !isValidElement(child) || !types.includes(child.type as React.ElementType));
    if (other !== undefined) {
        throw new Error(`${parent} takes only ${Object.keys(allowed).join(' and ')} as its children, but got ${getChildName(other)}. Wrap it in a FitRow.Item.`);
    }
};
