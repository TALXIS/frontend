import React, { useState } from 'react';
import { Icon } from '@fluentui/react';
import { Card } from './shared/Card';
import { Button } from './shared/controls';
import { PORTRAITS } from './shared/pictures';
import './styles/profile.css';

const DETAILS = [
  { icon: 'Mail', label: 'Email', value: <a href='mailto:tereza.mala@example.com'>tereza.mala@example.com</a> },
  { icon: 'POI', label: 'Works from', value: 'Brno, Mondays in Prague' },
  { icon: 'LocaleLanguage', label: 'Languages', value: 'Czech, English, German' },
];

export const Profile = () => {
  const [isCalling, setIsCalling] = useState(false);
  const [isWriting, setIsWriting] = useState(false);
  const [draft, setDraft] = useState('');
  const [isSent, setIsSent] = useState(false);

  const onSend = (event: React.FormEvent) => {
    event.preventDefault();
    if (!draft.trim()) {
      return;
    }
    setDraft('');
    setIsWriting(false);
    setIsSent(true);
  };

  const onWrite = () => {
    setIsSent(false);
    setIsWriting(!isWriting);
  };

  return (
    <Card label='Tereza Malá' className='wl-profile'>
      <header className='wl-profile__band'>
        <strong>Customer platform</strong>
        <span>Joined in 2019</span>
      </header>
      <div className='wl-profile__person'>
        <div className='wl-profile__avatar'>
          <img src={PORTRAITS.tereza} alt='' />
          <span className={isCalling ? 'wl-profile__presence wl-profile__presence--busy' : 'wl-profile__presence'} role='img' aria-label={isCalling ? 'In a call' : 'Available'} />
        </div>
        <div>
          <h3 className='wl-title wl-profile__name'>Tereza Malá</h3>
          <p className='wl-muted'>Lead product designer</p>
        </div>
      </div>
      <dl className='wl-profile__details'>
        {DETAILS.map(detail => (
          <div key={detail.label}>
            <Icon iconName={detail.icon} />
            <dt>{detail.label}</dt>
            <dd>{detail.value}</dd>
          </div>
        ))}
      </dl>
      {isWriting && (
        <form className='wl-profile__message' onSubmit={onSend}>
          <input className='wl-input' autoFocus aria-label='Message to Tereza' placeholder='Write to Tereza' value={draft} onChange={event => setDraft(event.target.value)} />
          <Button type='submit' kind='primary' icon='Send' aria-label='Send message' disabled={!draft.trim()} />
        </form>
      )}
      <footer className='wl-profile__actions'>
        <Button kind='primary' icon={isCalling ? 'DeclineCall' : 'Phone'} onClick={() => setIsCalling(!isCalling)}>{isCalling ? 'End call' : 'Call'}</Button>
        <Button icon={isSent ? 'CheckMark' : 'Chat'} aria-expanded={isWriting} onClick={onWrite}>{isSent ? 'Sent' : 'Message'}</Button>
      </footer>
    </Card>
  );
};
