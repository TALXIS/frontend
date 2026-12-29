import { useMemo } from "react";
import { getClassNames } from "@core";
import { getMarkerImageStyles } from "./styles";

export interface IMarkerImageProps {
    url: string;
    className?: string;
}

/** An image in place of the pin, its bottom centre on the position. */
export const MarkerImage = (props: IMarkerImageProps) => {
    const styles = useMemo(() => getMarkerImageStyles(), []);
    return <img src={props.url} alt="" draggable={false} className={getClassNames([styles.image, props.className])} />;
};
