import React from 'react';
import { getColorFromString, useTheme } from '@fluentui/react';
import { cx } from './cx';
import '../styles/base.css';

export type Scheme = 'light' | 'dark';

const useHostScheme = (): Scheme => {
  const background = getColorFromString(useTheme().semanticColors.bodyBackground);
  if (!background) {
    return 'light';
  }
  return 0.299 * background.r + 0.587 * background.g + 0.114 * background.b < 128 ? 'dark' : 'light';
};

interface FrameProps {
  scheme?: Scheme;
  className?: string;
  children: React.ReactNode;
}

/** The query container and the colour tokens everything inside a card reads. */
export const Frame = ({ scheme, className, children }: FrameProps) => {
  const hostScheme = useHostScheme();
  return <div className={cx('wl-frame', className)} data-scheme={scheme ?? hostScheme}>{children}</div>;
};

interface SurfaceProps {
  label: string;
  className?: string;
  height?: number;
  children: React.ReactNode;
}

export const Surface = ({ label, className, height, children }: SurfaceProps) => (
  <article className={cx('wl-card', className)} aria-label={label} style={height ? { height } : undefined}>{children}</article>
);

export const Card = ({ scheme, ...surface }: SurfaceProps & { scheme?: Scheme }) => (
  <Frame scheme={scheme}><Surface {...surface} /></Frame>
);
