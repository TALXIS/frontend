import { useMemo } from "react";
import { getClassNames } from "@core";
import { useTheme } from "@theme";
import { IDotComponents, DotComponents } from "./components";
import { getDotStyles } from "./styles";

export interface IDotProps {
    className?: string;
    /** Replacements for its slots. */
    components?: Partial<IDotComponents>;
}

/** The dot that marks where the user is. */
export const Dot = (props: IDotProps) => {
    const components = { ...DotComponents, ...props.components };
    const theme = useTheme();
    const styles = useMemo(() => getDotStyles(theme), [theme]);
    return components.onRender({ className: getClassNames([styles.dot, props.className]) });
};
