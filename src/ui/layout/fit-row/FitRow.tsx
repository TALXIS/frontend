import { useCallback, useMemo, useRef, useState } from "react";
import { getClassNames } from "@core";
import { WrapCompactContext } from "../WrapCompactContext";
import { FitRowComponents, IFitRowComponents } from "./components";
import { IsolatedItemContext, SetIsolatedItemContext } from "./context";
import { FitRowItems } from "./item";
import { getFitRowStyles } from "./styles";

/** Props for `FitRow.Root`. */
export interface IFitRowProps {
    /** A `FitRow.Start` and a `FitRow.End`. */
    children?: React.ReactNode;
    /** Added to the row's box. */
    className?: string;
    /** Replacements for the row's slots. */
    components?: Partial<IFitRowComponents>;
}

/** Keeps its parts on one line as long as it can: they shrink, then turn compact, then wrap. */
export const FitRowRoot = (props: IFitRowProps) => {
    const components = { ...FitRowComponents, ...props.components };
    const styles = useMemo(() => getFitRowStyles(), []);
    const [isolated, setIsolated] = useState<Element>();
    const boxRef = useRef<HTMLElement | null>(null);
    const contentRef = useCallback((content: HTMLDivElement | null) => { boxRef.current = content?.parentElement ?? null; }, []);

    return <SetIsolatedItemContext.Provider value={setIsolated}>
        <IsolatedItemContext.Provider value={isolated}>
            <WrapCompactContext boxRef={boxRef}>
                {components.onRender({
                    className: getClassNames([styles.fitRow, props.className]),
                    children: <div ref={contentRef} className={styles.content}><FitRowItems>{props.children}</FitRowItems></div>,
                })}
            </WrapCompactContext>
        </IsolatedItemContext.Provider>
    </SetIsolatedItemContext.Provider>;
};
