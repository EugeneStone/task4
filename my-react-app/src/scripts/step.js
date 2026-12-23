export const MOVES = ['Rock', 'Paper', 'Scissors'];

const POOL = [
  'Blaze', 'Frost', 'Storm', 'Ember', 'Tide', 'Gale',
  'Shade', 'Spark', 'Dusk', 'Dawn', 'Frostbite', 'Thunder',
];

export function freshName(taken) {
  const free = POOL.filter(n => !taken.includes(n));
  if (free.length) return free[Math.floor(Math.random() * free.length)];

  let i = 1;
  while (taken.includes(`Move ${i}`)) i++;
  return `Move ${i}`;
}