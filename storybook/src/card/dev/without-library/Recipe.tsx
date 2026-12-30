import React, { useRef, useState } from 'react';
import { Card } from './shared/Card';
import { Progress, Tag, Tick } from './shared/controls';
import { SOUP } from './shared/pictures';
import './styles/recipe.css';

const INGREDIENTS = [
  ['Hokkaido pumpkin', '1 kg'], ['Carrots', '2'], ['Onion', '1 large'], ['Garlic', '3 cloves'], ['Fresh ginger', '20 g'],
  ['Vegetable stock', '800 ml'], ['Coconut milk', '200 ml'], ['Olive oil', '3 tbsp'], ['Pumpkin seeds', 'a handful'],
];

const STEPS = [
  'Heat the oven to 200 °C. Cut the pumpkin into wedges and leave the skin on.',
  'Roast the pumpkin, carrots, onion and garlic with the oil for 30 minutes.',
  'Grate the ginger into a pot and warm it for a minute, until it smells sharp.',
  'Add the roasted vegetables and the stock, and simmer for five minutes.',
  'Blend until smooth, then stir in most of the coconut milk.',
  'Serve with the rest of the coconut milk and the toasted seeds.',
];

const TABS = ['Ingredients', 'Steps'] as const;

export const Recipe = () => {
  const [tab, setTab] = useState<typeof TABS[number]>('Ingredients');
  const [ready, setReady] = useState<ReadonlySet<string>>(new Set(['Olive oil', 'Onion']));
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const onToggle = (name: string) => setReady(current => {
    const next = new Set(current);
    if (!next.delete(name)) {
      next.add(name);
    }
    return next;
  });

  const onTabKeyDown = (event: React.KeyboardEvent) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') {
      return;
    }
    const next = tab === TABS[0] ? 1 : 0;
    setTab(TABS[next]);
    tabRefs.current[next]?.focus();
  };

  return (
    <Card label='Roasted pumpkin soup' className='wl-recipe' height={420}>
      <img className='wl-recipe__picture' src={SOUP} alt='Bowl of pumpkin soup with a swirl of coconut milk' />
      <header className='wl-recipe__header wl-row'>
        <h3 className='wl-title'>Roasted pumpkin soup</h3>
        <Tag icon='Clock'>45 min</Tag>
      </header>
      <div className='wl-recipe__tabs' role='tablist' aria-label='Recipe' onKeyDown={onTabKeyDown}>
        {TABS.map((name, index) => (
          <button key={name} ref={element => { tabRefs.current[index] = element; }} type='button' role='tab' aria-selected={tab === name} tabIndex={tab === name ? 0 : -1} onClick={() => setTab(name)}>{name}</button>
        ))}
      </div>
      <div key={tab} className='wl-recipe__list' role='tabpanel' aria-label={tab} tabIndex={0}>
        {tab === 'Ingredients' ? INGREDIENTS.map(([name, amount]) => (
          <label key={name} className='wl-check'>
            <Tick checked={ready.has(name)} onChange={() => onToggle(name)} />
            <span>{name}</span>
            <span className='wl-muted'>{amount}</span>
          </label>
        )) : <ol className='wl-recipe__steps'>{STEPS.map(step => <li key={step}>{step}</li>)}</ol>}
      </div>
      <footer className='wl-recipe__footer'>
        <span>{ready.size === INGREDIENTS.length ? 'Everything is ready' : `${ready.size} of ${INGREDIENTS.length} ready`}</span>
        <Progress label='Ingredients ready' value={ready.size} max={INGREDIENTS.length} />
      </footer>
    </Card>
  );
};
