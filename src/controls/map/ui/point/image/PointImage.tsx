import { useMemo } from "react";
import { getClassNames } from "@core";
import { getPointImageStyles } from "./styles";

export interface IPointImageProps {
    url: string;
    className?: string;
}

/** An image in place of the pin, its bottom centre on the position. */
export const PointImage = (props: IPointImageProps) => {
    const styles = useMemo(() => getPointImageStyles(), []);
    return <img src={props.url} alt="" draggable={false} className={getClassNames([styles.image, props.className])} />;
};
