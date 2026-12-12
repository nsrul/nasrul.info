export function scribble(seed: string) {
  let h = 2166136261;
  for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  const rnd = () => {
    h = Math.imul(h ^ (h >>> 15), 2246822519);
    h = Math.imul(h ^ (h >>> 13), 3266489917);
    h ^= h >>> 16;
    return (h >>> 0) / 4294967296;
  };
  const mid = 12.4;
  let x = 1.2 + rnd();
  let y = mid - 0.4;
  let d = `M ${x.toFixed(1)} ${(y + 1.2).toFixed(1)}`;
  d += ` C ${(x + 0.6).toFixed(1)} ${(y - 6.5).toFixed(1)}, ${(x + 3.2).toFixed(1)} ${(y - 5.2).toFixed(1)}, ${(x + 2.4).toFixed(1)} ${y.toFixed(1)}`;
  x += 2.6;
  const letters = 5 + Math.floor(rnd() * 3);
  for (let i = 0; i < letters; i += 1) {
    const w = 3.6 + rnd() * 2.8;
    const rise = 1.6 + rnd() * 2.2 + (i === 1 ? 2.4 : 0);
    const x3 = x + w;
    const drop = i === 3 && rnd() > 0.45 ? 3.2 + rnd() * 2 : 0;
    d += ` C ${(x + w * 0.28).toFixed(1)} ${(y - rise).toFixed(1)}, ${(x + w * 0.62).toFixed(1)} ${(y - rise * 0.25 + drop).toFixed(1)}, ${x3.toFixed(1)} ${(mid + (rnd() - 0.5) * 0.5).toFixed(1)}`;
    x = x3;
    y = mid + (rnd() - 0.5) * 0.4;
    if (x > 38) break;
  }
  d += ` C ${(x + 2).toFixed(1)} ${(y - 0.6).toFixed(1)}, ${Math.min(46, x + 5).toFixed(1)} ${(y + 0.3).toFixed(1)}, ${Math.min(47, x + 7).toFixed(1)} ${(y - 0.2).toFixed(1)}`;
  return d;
}

export function SignatureMark({ name }: { name: string }) {
  return (
    <svg viewBox="0 0 48 20" aria-hidden="true">
      <path d={scribble(name)} fill="none" stroke="currentColor" strokeWidth="0.85" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
