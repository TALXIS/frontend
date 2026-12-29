import { css } from "@fluentui/react";
import { ReactNode, useMemo } from "react";
import { ContainerComponents, IContainerComponents } from "./components";
import { getContainerStyles } from "./styles";

export interface IContainerProps {
    /** The badge. */
    children?: ReactNode;
    /** The box itself, for the popup to point at. */
    rootRef?: React.Ref<HTMLDivElement>;
    className?: string;
    /** Replacements for its slots. */
    components?: Partial<IContainerComponents>;
}

/** The box around a badge, which takes clicks and is as large as what is in it. */
export const Container = (props: IContainerProps) => {
    const components = { ...ContainerComponents, ...props.components };
    const styles = useMemo(() => getContainerStyles(), []);
    return components.onRender({ rootRef: props.rootRef, className: css(styles.container, props.className), children: props.children });
};
