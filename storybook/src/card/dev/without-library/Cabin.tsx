import React, { useState } from 'react';
import { Icon } from '@fluentui/react';
import { Card } from './shared/Card';
import { Button, Tag } from './shared/controls';
import { CABIN } from './shared/pictures';
import './styles/cabin.css';

const TAGS = ['Fireplace', 'Sauna', 'Dogs welcome'];

export const Cabin = () => {
  const [isSaved, setIsSaved] = useState(false);
  const [isBooked, setIsBooked] = useState(false);
  return (
    <Card label='Cabin under the Lusen' className='wl-cabin'>
      <div className='wl-cabin__picture'>
        <img src={CABIN} alt='A-frame cabin with lit windows in the snow at dusk' />
        <button type='button' className='wl-cabin__heart' aria-pressed={isSaved} aria-label='Save this cabin' onClick={() => setIsSaved(!isSaved)}>
          <Icon iconName={isSaved ? 'HeartFill' : 'Heart'} />
        </button>
      </div>
      <div className='wl-body'>
        <div className='wl-row'>
          <h3 className='wl-title'>Cabin under the Lusen</h3>
          <span className='wl-cabin__rating'><Icon iconName='FavoriteStarFill' /> 4.9 <span className='wl-muted'>(128)</span></span>
        </div>
        <p className='wl-cabin__place'>Modrava, Bohemian Forest</p>
        <p>Sleeps six at the end of a forest road. The ski trail starts behind the woodshed, and the nearest pub is a twenty-minute walk.</p>
        <div className='wl-tags'>{TAGS.map(tag => <Tag key={tag}>{tag}</Tag>)}</div>
      </div>
      <footer className='wl-footer'>
        <span><strong className='wl-cabin__price'>3 400 Kč</strong> <span className='wl-muted'>per night</span></span>
        <Button kind={isBooked ? 'secondary' : 'primary'} icon={isBooked ? 'CheckMark' : undefined} aria-pressed={isBooked} onClick={() => setIsBooked(!isBooked)}>
          {isBooked ? 'Booked' : 'Book'}
        </Button>
      </footer>
    </Card>
  );
};
