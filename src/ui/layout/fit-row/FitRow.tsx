import { Children, Fragment, isValidElement, useMemo, useRef, useState } from "react";
import { getClassNames } from "@core";
import { WrapCompactContext } from "../WrapCompactContext";
import { FitRowComponents, IFitRowComponents } from "./components";
import { IsolatedItemContext, SetIsolatedItemContext } from "./context";
import { FitRowItem } from "./item";
import { getFitRowStyles } from "./styles";

/** Props for `FitRow.Root`. */
export interface IFitRowProps {
    /** Only `FitRow.Item`s; anything else throws. */
    children?: React.ReactNode;
    /** Added to the row's box. */
    className?: string;
    /** Replacements for the row's slots. */
    components?: Partial<IFitRowComponents>;
}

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

const assertItems = (children: React.ReactNode) => {
    const other = Children.toArray(children).find(child => !isValidElement(child) || child.type !== FitRowItem);
    if (other !== undefined) {
        throw new Error(`FitRow.Root takes only FitRow.Item as its children, but got ${getChildName(other)}. Wrap it in a FitRow.Item.`);
    }
};

/** Keeps its parts on one line as long as it can: they shrink, then turn compact, then wrap. */
export const FitRowRoot = (props: IFitRowProps) => {
    assertItems(props.children);
    const components = { ...FitRowComponents, ...props.components };
    const styles = useMemo(() => getFitRowStyles(), []);
    const [isolated, setIsolated] = useState<Element>();
    const boxRef = useRef<HTMLDivElement>(null);

    return <SetIsolatedItemContext.Provider value={setIsolated}>
        <IsolatedItemContext.Provider value={isolated}>
            <WrapCompactContext boxRef={boxRef}>
                {components.onRender({
                    ref: boxRef,
                    className: getClassNames([styles.fitRow, props.className]),
                    children: props.children,
                })}
            </WrapCompactContext>
        </IsolatedItemContext.Provider>
    </SetIsolatedItemContext.Provider>;
};
