import React, { useCallback, useLayoutEffect, useRef, useState } from 'react';
import { ContextualMenu, DirectionalHint, Icon } from '@fluentui/react';
import { Button } from './controls';

export interface Command {
  key: string;
  text: string;
  icon: string;
  disabled?: boolean;
  onClick: () => void;
}

const GAP = 2;
const MORE_WIDTH = 32;

const countFitting = (widths: number[], available: number) => {
  const total = widths.reduce((sum, width) => sum + width, 0) + GAP * (widths.length - 1);
  if (total <= available) {
    return widths.length;
  }
  let used = MORE_WIDTH;
  let count = 0;
  while (count < widths.length && used + widths[count] + GAP <= available) {
    used += widths[count] + GAP;
    count++;
  }
  return count;
};

/** A row of commands whose tail folds into a menu when the row gets too narrow. */
export const OverflowCommands = ({ commands }: { commands: Command[] }) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const rulerRef = useRef<HTMLDivElement>(null);
  const moreRef = useRef<HTMLButtonElement>(null);
  const [visibleCount, setVisibleCount] = useState(commands.length);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const measure = useCallback(() => {
    if (!rootRef.current || !rulerRef.current) {
      return;
    }
    const widths = Array.from(rulerRef.current.children, child => Math.ceil(child.getBoundingClientRect().width));
    setVisibleCount(countFitting(widths, rootRef.current.clientWidth));
  }, []);

  useLayoutEffect(() => {
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(rootRef.current!);
    observer.observe(rulerRef.current!);
    return () => observer.disconnect();
  }, [measure]);

  const folded = commands.slice(visibleCount);
  return (
    <div ref={rootRef} className='wl-commands'>
      <div className='wl-commands__measure' aria-hidden>
        <div ref={rulerRef} className='wl-commands__ruler'>
          {commands.map(command => (
            <span key={command.key} className='wl-button wl-button--quiet'><Icon iconName={command.icon} /><span>{command.text}</span></span>
          ))}
        </div>
      </div>
      {commands.slice(0, visibleCount).map(command => (
        <Button key={command.key} kind='quiet' icon={command.icon} disabled={command.disabled} onClick={command.onClick}>{command.text}</Button>
      ))}
      {folded.length > 0 && (
        <Button ref={moreRef} kind='quiet' icon='More' aria-label='More commands' aria-haspopup='menu' aria-expanded={isMenuOpen} onClick={() => setIsMenuOpen(true)} />
      )}
      {isMenuOpen && folded.length > 0 && (
        <ContextualMenu
          target={moreRef}
          directionalHint={DirectionalHint.bottomRightEdge}
          onDismiss={() => setIsMenuOpen(false)}
          items={folded.map(command => ({
            key: command.key,
            text: command.text,
            disabled: command.disabled,
            iconProps: { iconName: command.icon },
            onClick: () => command.onClick(),
          }))}
        />
      )}
    </div>
  );
};
