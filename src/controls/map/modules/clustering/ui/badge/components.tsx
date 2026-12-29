import type { IPoint } from "../../../../interfaces";

/** What the badge is handed. */
export interface IBadgeRenderProps {
    className: string;
    /** How many records it stands for. */
    count: number;
    /** What a screen reader says, such as "12 records". */
    label: string;
    /** The points it stands for; `getRecord()` gives each one's record. */
    points: IPoint[];
    /** Zooms in on the records, or opens their popup. */
    onClick?: () => void;
}

/** The replaceable pieces of the badge. */
export interface IBadgeComponents {
    /** The badge itself. */
    onRender: (props: IBadgeRenderProps) => JSX.Element | null;
}

/** The defaults for {@link IBadgeComponents}. */
export const BadgeComponents: IBadgeComponents = {
    onRender: ({ className, count, label, onClick }) => <button type='button' className={className} aria-label={label} onClick={onClick}>{count}</button>,
};
