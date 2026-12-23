export function beats(list, a, b) {
  const n = list.length;
  const i = list.indexOf(a);
  const j = list.indexOf(b);
  if (i < 0 || j < 0 || i === j) return 0;

  const gap = (i - j + n) % n;
  return gap <= (n - 1) / 2 ? 1 : -1;
}