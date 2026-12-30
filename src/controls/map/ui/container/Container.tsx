import { ReactNode, useMemo } from "react";
import { getClassNames } from "@core";
import { Flex } from "@ui/layout";
import { IContainerComponents, ContainerComponents } from "./components";
import { getContainerStyles } from "./styles";

export interface IContainerProps {
    /** A length; left out, it fills its parent. */
    height?: string;
    className?: string;
    children?: ReactNode;
    components?: Partial<IContainerComponents>;
}

/** The box that fills its parent, with the adapter that draws the map inside it. */
export const Container = (props: IContainerProps) => {
    const components = { ...ContainerComponents, ...props.components };
    const styles = useMemo(() => getContainerStyles(!props.height), [props.height]);
    return <Flex.Root height={props.height} className={getClassNames([styles.container, props.className])} components={{ onRender: ({ className, children }) => components.onRender({ className, children }) }}>
        {props.children}
    </Flex.Root>;
};
