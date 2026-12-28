import { css } from "@fluentui/react";
import { useMemo } from "react";
import { useTheme } from "@theme";
import { RingComponents, IRingComponents } from "./components";
import { getRingStyles } from "./styles";

export interface IRingProps {
    /** In pixels. */
    diameter: number;
    className?: string;
    /** Replacements for its slots. */
    components?: Partial<IRingComponents>;
}

/** The circle the user is somewhere inside of. */
export const Ring = (props: IRingProps) => {
    const components = { ...RingComponents, ...props.components };
    const theme = useTheme();
    const styles = useMemo(() => getRingStyles(theme), [theme]);
    return components.onRender({ className: css(styles.ring, props.className), diameter: props.diameter });
};
