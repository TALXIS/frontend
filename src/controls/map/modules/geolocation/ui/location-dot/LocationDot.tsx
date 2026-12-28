import { useMemo } from "react";
import { getClassNames } from "@core";
import { useTheme } from "@theme";
import { ILocationDotComponents, LocationDotComponents } from "./components";
import { getLocationDotStyles } from "./styles";

export interface ILocationDotProps {
    className?: string;
    /** Replacements for its slots. */
    components?: Partial<ILocationDotComponents>;
}

/** The dot that marks where the user is. */
export const LocationDot = (props: ILocationDotProps) => {
    const components = { ...LocationDotComponents, ...props.components };
    const theme = useTheme();
    const styles = useMemo(() => getLocationDotStyles(theme), [theme]);
    return components.onRender({ className: getClassNames([styles.dot, props.className]) });
};
