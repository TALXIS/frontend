import { createContext, useContext } from "react";

export interface ICardContext {
    isBodyScrolled: boolean;
    onBodyScrolledChanged: (isScrolled: boolean) => void;
}

export const CardContext = createContext<ICardContext | undefined>(undefined);

/** `undefined` for parts drawn without the card's box, such as in a popup. */
export const useOptionalCardContext = () => useContext(CardContext);
