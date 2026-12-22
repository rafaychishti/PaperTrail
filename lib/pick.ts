/** Small seeded random generator, so a practice set survives a page refresh. */
export function seeded(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Picks up to n items, taking turns between groups so every topic gets a fair share. */
export function pickBalanced<T>(groups: T[][], n: number, seed: number): T[] {
  const rnd = seeded(seed);
  const shuffle = <U,>(list: U[]) => {
    const a = [...list];
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  };
  const queues = shuffle(groups.map(shuffle));
  const picked: T[] = [];
  while (picked.length < n && queues.some((q) => q.length)) for (const q of queues) if (picked.length < n && q.length) picked.push(q.shift()!);
  return shuffle(picked);
}
