import { useContext, useMemo, useRef } from "react";
import { getClassNames } from "@core";
import { useCompactItem } from "../../WrapCompactContext";
import { IsolatedItemContext, ItemContext } from "../context";
import { FitRowItemComponents, IFitRowItemComponents } from "./components";
import { getFitRowItemStyles } from "./styles";

/** Props for `FitRow.Item`. */
export interface IFitRowItemProps {
    /** One part of the row. */
    children?: React.ReactNode;
    /** Replacements for the item's slots. */
    components?: Partial<IFitRowItemComponents>;
}

/** One part of a `FitRow`, hidden while another part has the row to itself. */
export const FitRowItem = (props: IFitRowItemProps) => {
    const components = { ...FitRowItemComponents, ...props.components };
    const styles = useMemo(() => getFitRowItemStyles(), []);
    const ref = useRef<HTMLDivElement>(null);
    const isolated = useContext(IsolatedItemContext);
    const isHidden = !!isolated && !ref.current?.contains(isolated);
    useCompactItem();

    return <ItemContext.Provider value={ref}>
        {components.onRender({
            ref,
            className: getClassNames([styles.fitRowItem, isHidden ? styles.hidden : undefined]),
            children: props.children,
        })}
    </ItemContext.Provider>;
};
