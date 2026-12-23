import { useState } from 'react';
import Game from './components/Game';
import Settings from './components/Setting';
import { MOVES } from './scripts/step';

export default function App() {
  const [moves, setMoves] = useState(MOVES);
  const [view, setView] = useState('game');

  if (view === 'settings') {
    return <Settings moves={moves} setMoves={setMoves} onBack={() => setView('game')} />;
  }
  return (
    <Game
      moves={moves}
      onSettings={() => setView('settings')}
    />
  );
}