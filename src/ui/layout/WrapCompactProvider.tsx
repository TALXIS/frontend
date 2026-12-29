import { useRef } from "react";
import { WrapCompactContext } from "./WrapCompactContext";

export { useCompactItem } from "./WrapCompactContext";

/** Props for {@link WrapCompactProvider}, put on its box. */
export type IWrapCompactProviderProps = React.HTMLAttributes<HTMLDivElement>;

/** A box that tells everything inside it to draw compact once its parts wrap onto a second line, until it gets wider or loses an item. */
export const WrapCompactProvider = (props: IWrapCompactProviderProps) => {
    const { children, ...divProps } = props;
    const elementRef = useRef<HTMLDivElement>(null);

    return <WrapCompactContext boxRef={elementRef}>
        <div {...divProps} ref={elementRef}>{children}</div>
    </WrapCompactContext>;
};
