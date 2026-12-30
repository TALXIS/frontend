import React, { useEffect, useRef } from 'react';
import { Icon } from '@fluentui/react';
import { cx } from './cx';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  kind?: 'primary' | 'secondary' | 'quiet';
  icon?: string;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(({ kind = 'secondary', icon, className, children, ...rest }, ref) => (
  <button ref={ref} type='button' className={cx('wl-button', `wl-button--${kind}`, !children && 'wl-button--icon', className)} {...rest}>
    {icon && <Icon iconName={icon} />}
    {children && <span>{children}</span>}
  </button>
));

export type Tone = 'neutral' | 'good' | 'warn' | 'bad' | 'info';

interface TagProps {
  tone?: Tone;
  icon?: string;
  children: React.ReactNode;
}

export const Tag = ({ tone = 'neutral', icon, children }: TagProps) => (
  <span className={`wl-tag wl-tone--${tone}`}>{icon && <Icon iconName={icon} />}{children}</span>
);

interface TickProps {
  checked: boolean;
  mixed?: boolean;
  disabled?: boolean;
  label?: string;
  onChange: () => void;
}

export const Tick = ({ checked, mixed = false, disabled, label, onChange }: TickProps) => {
  const ref = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (ref.current) {
      ref.current.indeterminate = mixed;
    }
  }, [mixed]);
  return <input ref={ref} type='checkbox' className='wl-tick' checked={checked} disabled={disabled} aria-label={label} onChange={onChange} />;
};

interface ProgressProps {
  value: number;
  max: number;
  label: string;
}

export const Progress = ({ value, max, label }: ProgressProps) => (
  <div className='wl-progress' role='progressbar' aria-label={label} aria-valuemin={0} aria-valuemax={max} aria-valuenow={value}>
    <div style={{ width: `${(value / max) * 100}%` }} />
  </div>
);
