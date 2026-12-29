import { Callout, toCalloutTarget } from "@ui";
import type { IUiCalloutRenderProps } from "@ui";

const MAX_HEIGHT = 360;

/** A callout pointed at the badge; it scrolls once the cards are too many. */
export const PopupCallout = (props: IUiCalloutRenderProps) => <Callout target={toCalloutTarget(props.anchor)} calloutMaxHeight={MAX_HEIGHT} setInitialFocus className={props.className} onDismiss={() => props.onDismiss?.()}>{props.children}</Callout>;
