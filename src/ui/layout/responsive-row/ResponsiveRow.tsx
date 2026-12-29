import { useCallback, useMemo, useRef, useState } from "react";
import { getClassNames } from "@core";
import { WrapCompactContext } from "../WrapCompactContext";
import { ResponsiveRowComponents, IResponsiveRowComponents } from "./components";
import { IsolatedItemContext, SetIsolatedItemContext } from "./context";
import { ResponsiveRowItems } from "./item";
import { getResponsiveRowStyles } from "./styles";

/** Props for `ResponsiveRow.Root`. */
export interface IResponsiveRowProps {
    /** A `ResponsiveRow.Start` and a `ResponsiveRow.End`. */
    children?: React.ReactNode;
    /** Added to the row's box. */
    className?: string;
    /** Replacements for the row's slots. */
    components?: Partial<IResponsiveRowComponents>;
}

/** A row fitted to its width: its parts shrink, then turn compact, then wrap. */
export const ResponsiveRowRoot = (props: IResponsiveRowProps) => {
    const components = { ...ResponsiveRowComponents, ...props.components };
    const styles = useMemo(() => getResponsiveRowStyles(), []);
    const [isolated, setIsolated] = useState<Element>();
    const boxRef = useRef<HTMLElement | null>(null);
    const contentRef = useCallback((content: HTMLDivElement | null) => { boxRef.current = content?.parentElement ?? null; }, []);

    return <SetIsolatedItemContext.Provider value={setIsolated}>
        <IsolatedItemContext.Provider value={isolated}>
            <WrapCompactContext boxRef={boxRef}>
                {components.onRender({
                    className: getClassNames([styles.responsiveRow, props.className]),
                    children: <div ref={contentRef} className={styles.content}><ResponsiveRowItems>{props.children}</ResponsiveRowItems></div>,
                })}
            </WrapCompactContext>
        </IsolatedItemContext.Provider>
    </SetIsolatedItemContext.Provider>;
};
