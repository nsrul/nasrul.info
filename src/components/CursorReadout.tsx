import { useEffect, useState } from 'react';

const GAP = 14;
const LABEL_W = 140;
const LABEL_H = 16;

const place = (origin: number, size: number, limit: number) => {
  const after = origin + GAP;
  return after + size <= limit - 8
    ? after
    : Math.max(8, origin - size - GAP);
};

// The specimen's X/Y annotation, now following the pointer on every page.
export default function CursorReadout() {
  const [point, setPoint] = useState<{ x: number; y: number } | null>(null);

  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      return;
    }

    let last = 0;

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      if (event.timeStamp - last < 32) return;
      last = event.timeStamp;
      setPoint({ x: event.clientX, y: event.clientY });
    };

    const hide = () => setPoint(null);

    const onOut = (event: MouseEvent) => {
      if (!event.relatedTarget) hide();
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('mouseout', onOut);
    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('mouseout', onOut);
    };
  }, []);

  const style = point
    ? {
        transform: `translate(${place(point.x, LABEL_W, window.innerWidth)}px, ${place(point.y, LABEL_H, window.innerHeight)}px)`,
        visibility: 'visible' as const,
      }
    : undefined;

  return (
    <p aria-hidden="true" className="cursor-readout" style={style}>
      {point ? `X ${Math.round(point.x)}  Y ${Math.round(point.y)}` : null}
    </p>
  );
}
