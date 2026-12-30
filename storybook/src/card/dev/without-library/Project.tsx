import React, { useState } from 'react';
import { Icon } from '@fluentui/react';
import { Card } from './shared/Card';
import { Progress, Tag, Tick } from './shared/controls';
import { PORTRAITS } from './shared/pictures';
import './styles/project.css';

const TASKS = ['Sign the lease', 'Order the desks', 'Move the network room', 'Print new door signs', 'Hand back the old keys'];
const PEOPLE = [
  { name: 'Tereza Malá', picture: PORTRAITS.tereza },
  { name: 'Marek Hruška', picture: PORTRAITS.marek },
  { name: 'Amina Diallo', picture: PORTRAITS.amina },
  { name: 'Viktor Beneš', picture: PORTRAITS.viktor },
];

export const Project = () => {
  const [done, setDone] = useState([true, true, false, false, false]);
  const doneCount = done.filter(Boolean).length;
  const isFinished = doneCount === TASKS.length;
  return (
    <Card label='Move to Karlín' className='wl-project'>
      <header className='wl-header wl-row'>
        <h3 className='wl-title'>Move to Karlín</h3>
        <Tag tone={isFinished ? 'good' : 'info'} icon={isFinished ? 'CheckMark' : undefined}>{isFinished ? 'Finished' : 'In progress'}</Tag>
      </header>
      <div className='wl-project__progress'>
        <Progress label='Tasks done' value={doneCount} max={TASKS.length} />
        <span>{(doneCount / TASKS.length) * 100}%</span>
      </div>
      <div className='wl-project__tasks'>
        {TASKS.map((task, index) => (
          <label key={task} className='wl-check'>
            <Tick checked={done[index]} onChange={() => setDone(done.map((value, position) => position === index ? !value : value))} />
            <span>{task}</span>
          </label>
        ))}
      </div>
      <footer className='wl-footer'>
        <ul className='wl-project__people' aria-label='People'>
          {PEOPLE.map(person => <li key={person.name}><img className='wl-avatar' src={person.picture} alt={person.name} title={person.name} /></li>)}
        </ul>
        <span className='wl-muted wl-project__due'><Icon iconName='Calendar' /> Due 29 January</span>
      </footer>
    </Card>
  );
};
