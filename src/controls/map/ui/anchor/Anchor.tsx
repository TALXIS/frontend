import { ReactNode, useMemo } from "react";
import { getClassNames } from "@core";
import { AnchorComponents, IAnchorComponents } from "./components";
import { getAnchorStyles } from "./styles";

export interface IAnchorProps {
    className?: string;
    children?: ReactNode;
    components?: Partial<IAnchorComponents>;
}

/** Centres its children on one spot and lets clicks through to the map. */
export const Anchor = (props: IAnchorProps) => {
    const components = { ...AnchorComponents, ...props.components };
    const styles = useMemo(() => getAnchorStyles(), []);
    return components.onRender({ className: getClassNames([styles.container, props.className]), children: props.children });
};
