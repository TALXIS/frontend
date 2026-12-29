import { useContext, useMemo, useRef } from "react";
import { getClassNames } from "@core";
import { useCompactItem } from "../../WrapCompactContext";
import { IsolatedItemContext, ItemContext } from "../context";
import { getResponsiveRowItemStyles } from "./styles";

/** The box around one child of a region, which hides while another part has the row to itself. */
export const ResponsiveRowItem = (props: { children?: React.ReactNode }) => {
    const styles = useMemo(() => getResponsiveRowItemStyles(), []);
    const ref = useRef<HTMLDivElement>(null);
    const isolated = useContext(IsolatedItemContext);
    const isHidden = !!isolated && !ref.current?.contains(isolated);
    useCompactItem();

    return <ItemContext.Provider value={ref}>
        <div ref={ref} className={getClassNames([styles.responsiveRowItem, isHidden ? styles.hidden : undefined])}>{props.children}</div>
    </ItemContext.Provider>;
};
