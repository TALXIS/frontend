import type * as CardNamespace from './namespace';

export * as Card from './namespace';
/** The pieces of a card, attached to the card itself. */
export type ICardParts = Omit<typeof CardNamespace, 'Root'>;
export type { ICardUi } from './ui';
export type { ICardProps } from './Card';
export type { ICardComponents } from './ui/container';
export type { ICardHeaderProps } from './adapters/header';
export type { ICardHeaderComponents, ICardHeaderPartsComponents } from './ui/header';
export type { ICardTitleProps, ICardTitleComponents } from './ui/title';
export type { ICardBodyProps, ICardBodyComponents } from './ui/body';
export type { ICardImageProps, ICardImageComponents } from './ui/image';
export type { ICardFooterProps } from './adapters/footer';
export type { ICardFooterComponents } from './ui/footer';
