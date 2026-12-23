import { useEffect, useState } from 'react';
import {
  DndContext, closestCenter, PointerSensor, useSensor, useSensors,
} from '@dnd-kit/core';
import {
  SortableContext, verticalListSortingStrategy,
  arrayMove, useSortable,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { freshName } from '../scripts/step';

function MoveRow({ name, canDelete, onRename, onDelete }) {
  const [val, setVal] = useState(name);
  useEffect(() => setVal(name), [name]);

  const { attributes, listeners, setNodeRef, transform, transition, isDragging } =
    useSortable({ id: name });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <li ref={setNodeRef} style={style}
        className="flex gap-2 items-center bg-slate-800 rounded p-2">
      <span {...attributes} {...listeners}
            className="cursor-grab select-none text-slate-500 px-2">⋮⋮</span>
      <input
        value={val}
        onChange={e => setVal(e.target.value)}
        onBlur={() => onRename(name, val.trim())}
        className="flex-1 bg-transparent text-white outline-none border-b
                   border-slate-600 focus:border-indigo-500 px-1"
      />
      <button disabled={!canDelete} onClick={() => onDelete(name)}
              className="px-2 text-rose-400 disabled:opacity-30">✕</button>
    </li>
  );
}

export default function Settings({ moves, setMoves, onBack }) {
  const [err, setErr] = useState('');
  const sensors = useSensors(useSensor(PointerSensor, {
    activationConstraint: { distance: 4 },
  }));

  const valid = moves.length >= 3 && moves.length % 2 === 1;

  const add = () => {
    setErr('');
    setMoves([...moves, freshName(moves)]);
  };

  const remove = (name) => {
    if (moves.length <= 3) return;
    setErr('');
    setMoves(moves.filter(m => m !== name));
  };

  const rename = (oldName, newName) => {
    if (!newName || newName === oldName) return;
    if (moves.includes(newName)) {
      setErr(`"${newName}" уже есть`);
      return;
    }
    setErr('');
    setMoves(moves.map(m => (m === oldName ? newName : m)));
  };

  const onDragEnd = ({ active, over }) => {
    if (!over || active.id === over.id) return;
    setMoves(arrayMove(moves, moves.indexOf(active.id), moves.indexOf(over.id)));
  };

  return (
    <div className="max-w-xl mx-auto p-6 space-y-5">
      <header className="flex justify-between items-center">
        <h2 className="text-xl font-bold">Ходы</h2>
        <button onClick={onBack} disabled={!valid}
                className="text-sm text-slate-400 hover:text-black disabled:opacity-30 cursor-pointer">
          ← Назад
        </button>
      </header>

      <p className="text-sm text-slate-400">
        Каждый ход побеждает {(moves.length - 1) / 2} ходов перед собой (по кругу).
        Порядок меняется перетаскиванием.
      </p>
      <br/>
      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={onDragEnd}>
        <SortableContext items={moves} strategy={verticalListSortingStrategy}>
          <ul className="space-y-2">
            {moves.map(m => (
              <MoveRow
                key={m}
                name={m}
                canDelete={moves.length > 3}
                onRename={rename}
                onDelete={remove}
              />
            ))}
          </ul>
        </SortableContext>
      </DndContext>

      <div className="flex gap-3 items-center">
        <button onClick={add}
                className="px-4 py-2 rounded bg-indigo-600 text-white">
          + Дабавить
        </button>
        {!valid && (
          <span className="text-amber-400 text-sm">
            Нужно нечётное число ≥ 3 (сейчас {moves.length})
          </span>
        )}
      </div>

      {err && <p className="text-rose-400 text-sm">{err}</p>}
    </div>
  );
}