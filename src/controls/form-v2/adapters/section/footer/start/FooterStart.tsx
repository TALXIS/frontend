import type { ComponentProps } from "react";
import { Card } from "@controls/card";
import { useFormSection } from "../../context";

/** Props for `FormV2.Section.Footer.Start`. */
export interface IFooterStartProps extends ComponentProps<typeof Card.Footer.Start> { }

/** The start of the section's footer. */
export const FooterStart = (props: IFooterStartProps) => {
    //called only to throw outside a section
    useFormSection();
    return <Card.Footer.Start {...props} />;
};
