import { useMemo } from "react";
import { getClassNames } from "@core";
import { HeaderButton } from "./button";
import { HeaderComponents, IHeaderComponents } from "./components";
import { getHeaderStyles } from "./styles";

/** Props for the header, as plain UI. */
export interface IHeaderProps {
    /** What the header holds, laid out by itself. */
    children?: React.ReactNode;
    /** Added to the header's box. */
    className?: string;
    /** Insets the content from the edges, for a control that fills its parent. */
    isPadded?: boolean;
    /** Replacements for the header's slots. */
    components?: Partial<IHeaderComponents>;
}

const HeaderRoot = (props: IHeaderProps) => {
    const { isPadded, className, children } = props;
    const components = { ...HeaderComponents, ...props.components };
    const styles = useMemo(() => getHeaderStyles(!!isPadded), [isPadded]);

    return components.onRender({ className: getClassNames([styles.datasetControlHeader, className]), children });
};

/** The space above the records, with no layout of its own. */
export const Header = Object.assign(HeaderRoot, {
    /** A button in the header, with the `CommandButton` its slot draws. */
    Button: HeaderButton,
});
