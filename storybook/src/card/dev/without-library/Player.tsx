import React, { useEffect, useReducer } from 'react';
import { Card } from './shared/Card';
import { Button } from './shared/controls';
import { COVERS } from './shared/pictures';
import './styles/player.css';

const SONGS = [
  { title: 'Paper Lanterns', artist: 'Night Tram', cover: COVERS.lanterns, length: 214 },
  { title: 'Slow Harbour', artist: 'Ida Vrba', cover: COVERS.harbour, length: 187 },
  { title: 'Static Bloom', artist: 'The Low Shelf', cover: COVERS.static, length: 241 },
];

const RESTART_AFTER = 3;

interface State {
  index: number;
  position: number;
  isPlaying: boolean;
}

type Action = { type: 'toggle' | 'tick' | 'previous' | 'next' } | { type: 'seek'; position: number };

const goTo = (state: State, step: number): State => ({ ...state, index: (state.index + step + SONGS.length) % SONGS.length, position: 0 });

const reduce = (state: State, action: Action): State => {
  switch (action.type) {
    case 'toggle':
      return { ...state, isPlaying: !state.isPlaying };
    case 'tick':
      return state.position + 1 > SONGS[state.index].length ? goTo(state, 1) : { ...state, position: state.position + 1 };
    case 'previous':
      return state.position > RESTART_AFTER ? { ...state, position: 0 } : goTo(state, -1);
    case 'next':
      return goTo(state, 1);
    case 'seek':
      return { ...state, position: action.position };
  }
};

const formatTime = (seconds: number) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;

export const Player = () => {
  const [{ index, position, isPlaying }, dispatch] = useReducer(reduce, { index: 0, position: 47, isPlaying: false });
  const song = SONGS[index];

  useEffect(() => {
    if (!isPlaying) {
      return;
    }
    const timer = window.setInterval(() => dispatch({ type: 'tick' }), 1000);
    return () => window.clearInterval(timer);
  }, [isPlaying]);

  return (
    <Card label='Music player' className='wl-player'>
      <img className='wl-player__cover' src={song.cover} alt={`Cover of ${song.title}`} />
      <div className='wl-player__side'>
        <div>
          <h3 className='wl-title'>{song.title}</h3>
          <p className='wl-muted'>{song.artist}</p>
        </div>
        <div>
          <input
            type='range'
            className='wl-player__slider'
            aria-label='Position'
            aria-valuetext={`${formatTime(position)} of ${formatTime(song.length)}`}
            min={0}
            max={song.length}
            value={position}
            style={{ '--played': `${(position / song.length) * 100}%` } as React.CSSProperties}
            onChange={event => dispatch({ type: 'seek', position: Number(event.target.value) })}
          />
          <div className='wl-player__times'><span>{formatTime(position)}</span><span>−{formatTime(song.length - position)}</span></div>
        </div>
        <div className='wl-player__controls'>
          <Button kind='quiet' icon='Previous' aria-label='Previous' onClick={() => dispatch({ type: 'previous' })} />
          <Button kind='primary' className='wl-player__play' icon={isPlaying ? 'Pause' : 'Play'} aria-label={isPlaying ? 'Pause' : 'Play'} onClick={() => dispatch({ type: 'toggle' })} />
          <Button kind='quiet' icon='Next' aria-label='Next' onClick={() => dispatch({ type: 'next' })} />
        </div>
      </div>
    </Card>
  );
};
