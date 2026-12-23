import { useCallback, useEffect, useState } from 'react';
import { beats } from '../scripts/gameLogic';
import { commit, verify } from '../scripts/hmac';

import defaultPic from '../assets/lap.svg';
import winPic     from '../assets/happy-lap.svg';
import losePic    from '../assets/sad-lap.svg';

export default function Game({ moves, onSettings }) {
  const [round, setRound] = useState(null);   
  const [picked, setPicked] = useState(null);
  const [verified, setVerified] = useState(null);

  const startRound = useCallback(() => {
    const move = moves[Math.floor(Math.random() * moves.length)];
    commit(move).then(setRound);
    setPicked(null);
    setVerified(null);
  }, [moves]);

  useEffect(() => { startRound(); }, [startRound]);

  const result = picked && round ? beats(moves, picked, round.move) : null;
  const label =
    result === 1 ? 'Победа' :
    result === -1 ? 'Поражение' :
    result === 0 ? 'Ничья' : '';
 
  const pic =
    result === 1  ? losePic :
    result === -1 ? winPic  :
                    defaultPic;

  return (
    <div className="max-w-2xl mx-auto p-6 space-y-6">
      <header className="flex justify-between items-center">
        <h1 className="text-2xl font-bold"></h1>
        <button onClick={onSettings} className="text-sm text-slate-400 hover:text-black cursor-pointer">
          Настройки
        </button>
      </header>

      {round && (
        <div className="bg-slate-800 rounded-lg p-3 font-mono text-xs text-slate-300 break-all">
          <span className="text-slate-500">Хэш: </span>{round.hmac}
        </div>
      )}

 
      <div className="flex justify-center">
        <img
          src={pic}
          alt="computer"
          className={`w-58 h-58 object-contain transition-all duration-300
                      ${result === 1 ? 'drop-shadow-[0_0_12px_rgba(16,185,129,0.6)]' : ''}
                      ${result === -1 ? 'drop-shadow-[0_0_12px_rgba(244,63,94,0.6)]' : ''}`}
        />
      </div>

 
<div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
  {moves.map(m => {
    const isPicked = picked === m;
    const isDisabled = !!picked && !isPicked;

    return (
      <button
        key={m}
        disabled={!!picked}
        onClick={() => setPicked(m)}
        className={`
          px-5 py-3 rounded-lg text-base font-medium
          bg-slate-800 text-slate-100
          border border-slate-700
          transition-colors duration-150
          hover:bg-slate-700 hover:border-slate-600
          active:bg-slate-700
          disabled:cursor-not-allowed
          ${isPicked
            ? 'bg-indigo-600 border-indigo-500 text-white hover:bg-indigo-600'
            : ''}
          ${isDisabled
            ? 'opacity-40'
            : ''}
        `}
      >
        {m}
      </button>
    );
  })}
</div>

      {picked && round && (
        <div className="bg-slate-500 rounded-lg p-4 space-y-2">
          <p>Ты: <b>{picked}</b>. Компьютер: <b>{round.move}</b>.</p>
          <p className={`text-xl font-bold ${
            result === 1 ? 'text-emerald-400' :
            result === -1 ? 'text-rose-400' : 'text-slate-300'
          }`}>{label}</p>

          <details className="text-sm text-slate-100 pt-2">
            <summary className="cursor-pointer">Проверка на честность</summary>
            <p className="font-mono text-xs break-all mt-2">key: {round.key}</p>
            <button
              onClick={() => verify(round.move, round.key, round.hmac).then(setVerified)}
              className="mt-2 px-3 py-1 rounded bg-emerald-700 text-white text-sm"
            >
              Проверить
            </button>
            {verified !== null && (
              <p className="mt-1">{verified ? '✓ HMAC гуд' : '✗ не гуд'}</p>
            )}
          </details>

          <button onClick={startRound}
                  className="mt-2 px-4 py-2 rounded bg-slate-600 text-white">
            Играть еще
          </button>
        </div>
      )}
    </div>
  );
}