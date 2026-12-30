import { useMemo, useRef, useState } from "react";
import { getClassNames } from "@core";
import { WrapCompactContext } from "../WrapCompactContext";
import { assertChildren } from "./assertChildren";
import { FitRowComponents, IFitRowComponents } from "./components";
import { IsolatedItemContext, SetIsolatedItemContext } from "./context";
import { FIT_ROW_PARTS } from "./parts";
import { getFitRowStyles } from "./styles";

/** Props for `FitRow.Root`. */
export interface IFitRowProps {
    /** Only `FitRow.Item`, `FitRow.Group`, `FitRow.Start` and `FitRow.End`; anything else throws. */
    children?: React.ReactNode;
    /** Added to the row's box. */
    className?: string;
    /** Replacements for the row's slots. */
    components?: Partial<IFitRowComponents>;
}

/** Keeps its parts on one line as long as it can: they shrink, then turn compact, then wrap. */
export const FitRowRoot = (props: IFitRowProps) => {
    assertChildren('FitRow.Root', props.children, FIT_ROW_PARTS);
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
