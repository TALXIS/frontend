import { useMemo } from "react";
import { useTheme } from "@theme";
import { IPinComponents, PinComponents } from "./components";
import { MarkerDot } from "./dot";
import { getPinStyles } from "./styles";

export interface IPinProps {
    /** Replacements for its slots. */
    components?: Partial<IPinComponents>;
}

/** The shape of a pin, its tip at the bottom centre of the marker's box. */
export const Pin = (props: IPinProps) => {
    const components = { ...PinComponents, ...props.components };
    const theme = useTheme();
    const styles = useMemo(() => getPinStyles(theme), [theme]);

    return components.onRender({
        className: styles.pin,
        children: <MarkerDot components={components.dot} />,
    });
};
