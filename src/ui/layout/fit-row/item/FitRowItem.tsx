import { useContext, useMemo, useRef } from "react";
import { useCompactItem } from "../../WrapCompactContext";
import { IsolatedItemContext, ItemContext } from "../context";
import { FitRowItemComponents, IFitRowItemComponents } from "./components";
import { getFitRowItemStyles } from "./styles";

interface IFitRowItemBaseProps {
    /** One part of the row. */
    children?: React.ReactNode;
    /** Replacements for the item's slots. */
    components?: Partial<IFitRowItemComponents>;
}

interface IFitRowItemContentProps extends IFitRowItemBaseProps {
    /** Lets the part shrink from the width of its content down to this many pixels. */
    minWidth?: number;
    fill?: false;
}

interface IFitRowItemFillProps extends IFitRowItemBaseProps {
    /** The width in pixels the part keeps when nothing is left over. */
    minWidth: number;
    /** Gives the part all the width the others leave. */
    fill?: boolean;
}

/** Props for `FitRow.Item`; `fill` needs a `minWidth`. */
export type IFitRowItemProps = IFitRowItemContentProps | IFitRowItemFillProps;

/** One part of a `FitRow`, hidden while another part has the row to itself. */
export const FitRowItem = (props: IFitRowItemProps) => {
    const components = { ...FitRowItemComponents, ...props.components };
    const { minWidth, fill } = props;
    const styles = useMemo(() => getFitRowItemStyles(minWidth, fill), [minWidth, fill]);
    const ref = useRef<HTMLDivElement>(null);
    const isolated = useContext(IsolatedItemContext);
    const isHidden = !!isolated && !ref.current?.contains(isolated);
    const boxClassName = minWidth === undefined ? styles.fitRowItem : styles.sizedFitRowItem;
    useCompactItem();

    return <ItemContext.Provider value={ref}>
        {components.onRender({
            ref,
            className: isHidden ? styles.hidden : boxClassName,
            children: props.children,
        })}
    </ItemContext.Provider>;
};
