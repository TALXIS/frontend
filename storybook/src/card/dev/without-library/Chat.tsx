import React, { useEffect, useRef, useState } from 'react';
import { Card } from './shared/Card';
import { Button } from './shared/controls';
import { cx } from './shared/cx';
import { PORTRAITS } from './shared/pictures';
import './styles/chat.css';

interface Message {
  id: number;
  isMine: boolean;
  text: string;
}

const START: Message[] = [
  { id: 1, isMine: false, text: 'Morning! The samples from the printer came in.' },
  { id: 2, isMine: true, text: 'Finally. How do they look?' },
  { id: 3, isMine: false, text: 'The matt one is lovely. The glossy one shows every fingerprint.' },
  { id: 4, isMine: true, text: 'Matt it is, then. Is the green closer this time?' },
  { id: 5, isMine: false, text: 'Much closer. I left both on your desk so you can check in daylight.' },
  { id: 6, isMine: false, text: 'They need our answer by three.' },
];

const REPLIES = ['Sounds good to me.', 'Let me check and get back to you.', 'Great, I will tell the printer.', 'Shall we look at it together after lunch?'];
const REPLY_DELAY = 1600;
const NEAR_BOTTOM = 140;

export const Chat = () => {
  const [messages, setMessages] = useState(START);
  const [draft, setDraft] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isCalling, setIsCalling] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const replyTimer = useRef<number>();
  const replyCount = useRef(0);
  const isFirstScroll = useRef(true);

  useEffect(() => () => window.clearTimeout(replyTimer.current), []);

  useEffect(() => {
    const list = listRef.current!;
    const isNearBottom = list.scrollHeight - list.clientHeight - list.scrollTop < NEAR_BOTTOM;
    if (isFirstScroll.current || messages[messages.length - 1].isMine || isNearBottom) {
      list.scrollTo({ top: list.scrollHeight, behavior: isFirstScroll.current ? 'auto' : 'smooth' });
    }
    isFirstScroll.current = false;
  }, [messages, isTyping]);

  const add = (text: string, isMine: boolean) => setMessages(current => [...current, { id: current.length + 1, isMine, text }]);

  const reply = () => {
    setIsTyping(false);
    add(REPLIES[replyCount.current++ % REPLIES.length], false);
  };

  const onSend = (event: React.FormEvent) => {
    event.preventDefault();
    const text = draft.trim();
    if (!text) {
      return;
    }
    add(text, true);
    setDraft('');
    setIsTyping(true);
    window.clearTimeout(replyTimer.current);
    replyTimer.current = window.setTimeout(reply, REPLY_DELAY);
  };

  return (
    <Card label='Chat with Marek Hruška' className='wl-chat' height={380}>
      <header className={cx('wl-chat__header', isScrolled && 'wl-chat__header--scrolled')}>
        <img className='wl-avatar' src={PORTRAITS.marek} alt='' />
        <div className='wl-chat__person'>
          <h3 className='wl-title'>Marek Hruška</h3>
          <p className='wl-muted' aria-live='polite'>{isCalling ? 'Calling…' : isTyping ? 'Typing…' : 'Active now'}</p>
        </div>
        <Button kind={isCalling ? 'primary' : 'secondary'} icon={isCalling ? 'DeclineCall' : 'Phone'} aria-label={isCalling ? 'End call' : 'Call Marek'} onClick={() => setIsCalling(!isCalling)} />
      </header>
      <div ref={listRef} className='wl-chat__messages' role='log' aria-label='Messages' tabIndex={0} onScroll={event => setIsScrolled(event.currentTarget.scrollTop > 0)}>
        {messages.map(message => (
          <div key={message.id} className={cx('wl-chat__message', message.isMine && 'wl-chat__message--mine')}>
            <span className='wl-hidden'>{message.isMine ? 'You: ' : 'Marek: '}</span>{message.text}
          </div>
        ))}
        {isTyping && <div className='wl-chat__message wl-chat__typing' aria-hidden><i /><i /><i /></div>}
      </div>
      <form className='wl-chat__composer' onSubmit={onSend}>
        <input className='wl-input' aria-label='Message' placeholder='Write a message' value={draft} onChange={event => setDraft(event.target.value)} />
        <Button type='submit' kind='primary' icon='Send' aria-label='Send' disabled={!draft.trim()} />
      </form>
    </Card>
  );
};
