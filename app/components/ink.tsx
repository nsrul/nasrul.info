"use client";

import { useEffect, useState, type ComponentType, type CSSProperties } from "react";

const HAND = "/fonts/Caveat-Text.ttf";
const STRONG = "/fonts/Caveat-Bold.ttf";
const SIGN = "https://penflow.cretu.dev/fonts/BrittanySignature.ttf";
export const INK = "#171717";
export const SOFT = "#4a4a4a";

type PenProps = {
  text: string;
  fontUrl: string;
  color?: string;
  size?: number;
  speed?: number;
  lineHeight?: number;
  quality?: "calm" | "balanced" | "snappy";
  seed?: string | number;
  animate?: boolean;
  profile?: { outerOnly?: boolean };
};

// Brittany's swash, measured with reduced motion on, as fractions of the canvas.
// The box is fixed so the crop does not chase the pen while the name draws.
const SIGN_CROP = { top: 0.127, right: 0.032, bottom: 0.249, left: 0.04 };

type InkCrop = {
  top: number;
  right: number;
  bottom: number;
  left: number;
  w: number;
  h: number;
};

export function Ink({
  text,
  rem,
  sign = false,
  inline = false,
  color = INK,
  animate = false,
  speed = 1,
  seed,
  lineHeight = 1.28,
  strong = false,
  fontUrl,
}: {
  text: string;
  rem: number;
  sign?: boolean;
  inline?: boolean;
  color?: string;
  animate?: boolean;
  speed?: number;
  seed?: string;
  lineHeight?: number;
  strong?: boolean;
  fontUrl?: string;
}) {
  const { size, reduce } = usePenSize(rem);
  const Pen = usePenflow();
  const [span, setSpan] = useState<HTMLSpanElement | null>(null);
  const crop = useInkCrop(span, sign, text, size);

  if (!Pen) return null;

  const style = {
    fontSize: `${rem}rem`,
    ...(crop
      ? {
          "--crop-top": `${crop.top}px`,
          "--crop-right": `${crop.right}px`,
          "--crop-bottom": `${crop.bottom}px`,
          "--crop-left": `${crop.left}px`,
          "--full-w": `${crop.w}px`,
          "--full-h": `${crop.h}px`,
        }
      : {}),
  } as CSSProperties;

  return (
    <span
      ref={setSpan}
      className={[sign ? "pen pen-sign" : inline ? "pen pen-inline" : "pen", crop ? "is-cropped" : ""]
        .filter(Boolean)
        .join(" ")}
      style={style}
      aria-hidden="true"
    >
      <Pen
        text={text}
        fontUrl={fontUrl ?? (sign ? SIGN : strong ? STRONG : HAND)}
        size={size}
        color={color}
        animate={animate && !reduce}
        speed={speed}
        lineHeight={lineHeight}
        quality={sign ? "calm" : "balanced"}
        seed={seed ?? text}
        profile={sign ? undefined : { outerOnly: true }}
      />
    </span>
  );
}

function useInkCrop(span: HTMLSpanElement | null, sign: boolean, text: string, size: number) {
  const [crop, setCrop] = useState<InkCrop | null>(null);
  const [pass, setPass] = useState(0);

  useEffect(() => {
    const onResize = () => {
      setCrop(null);
      setPass((n) => n + 1);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    if (crop) return;
    if (!span) return;
    let cancelled = false;
    let frame = 0;
    let lastBitmap = -1;
    let stable = 0;
    let tries = 0;

    const tick = () => {
      if (cancelled) return;
      const canvas = span.querySelector("canvas");
      if (!canvas || canvas.clientWidth < 2 || canvas.width < 2) {
        if (tries++ < 240) frame = requestAnimationFrame(tick);
        return;
      }
      if (canvas.width !== lastBitmap) {
        lastBitmap = canvas.width;
        stable = 0;
        frame = requestAnimationFrame(tick);
        return;
      }
      if (stable++ < 1) {
        frame = requestAnimationFrame(tick);
        return;
      }
      const dw = canvas.clientWidth;
      const dh = canvas.clientHeight;
      // Before the font arrives Penflow sizes the canvas to size * 3. Wait for the real line.
      if (sign && dw <= size * 3.15) {
        if (tries++ < 240) frame = requestAnimationFrame(tick);
        return;
      }
      if (sign) {
        setCrop({
          top: dh * SIGN_CROP.top,
          right: dw * SIGN_CROP.right,
          bottom: dh * SIGN_CROP.bottom,
          left: dw * SIGN_CROP.left,
          w: dw,
          h: dh,
        });
        return;
      }
      const bounds = inkBounds(canvas);
      if (!bounds) {
        if (tries++ < 240) frame = requestAnimationFrame(tick);
        return;
      }
      const pad = 1.5;
      setCrop({
        top: Math.max(0, (bounds.minY * dh) / canvas.height - pad),
        bottom: Math.max(0, ((canvas.height - 1 - bounds.maxY) * dh) / canvas.height - pad),
        left: Math.max(0, (bounds.minX * dw) / canvas.width - pad),
        right: Math.max(0, ((canvas.width - 1 - bounds.maxX) * dw) / canvas.width - pad),
        w: dw,
        h: dh,
      });
    };

    frame = requestAnimationFrame(tick);
    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
    };
  }, [crop, pass, span, sign, size, text]);

  return crop;
}

function inkBounds(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  const w = canvas.width;
  const h = canvas.height;
  let data: Uint8ClampedArray;
  try {
    data = ctx.getImageData(0, 0, w, h).data;
  } catch {
    return null;
  }
  const step = w * h > 250_000 ? 2 : 1;
  let minX = w;
  let minY = h;
  let maxX = -1;
  let maxY = -1;
  let n = 0;
  for (let y = 0; y < h; y += step) {
    const row = y * w;
    for (let x = 0; x < w; x += step) {
      if (data[(row + x) * 4 + 3] > 12) {
        n += 1;
        if (x < minX) minX = x;
        if (y < minY) minY = y;
        if (x > maxX) maxX = x;
        if (y > maxY) maxY = y;
      }
    }
  }
  if (n < 6) return null;
  return {
    minX: Math.max(0, minX - step),
    minY: Math.max(0, minY - step),
    maxX: Math.min(w - 1, maxX + step),
    maxY: Math.min(h - 1, maxY + step),
  };
}

function usePenflow() {
  const [Pen, setPen] = useState<ComponentType<PenProps> | null>(null);

  useEffect(() => {
    let cancelled = false;
    import("penflow/react").then((mod) => {
      if (!cancelled) setPen(() => mod.Penflow);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  return Pen;
}

function usePenSize(rem: number) {
  const [size, setSize] = useState(Math.round(rem * 16));
  const [reduce, setReduce] = useState(false);

  useEffect(() => {
    const measure = () => {
      const root = Number.parseFloat(getComputedStyle(document.documentElement).fontSize);
      setSize(Math.round(rem * (Number.isFinite(root) ? root : 16)));
    };
    measure();
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onMotion = () => setReduce(motion.matches);
    onMotion();
    motion.addEventListener("change", onMotion);
    window.addEventListener("resize", measure);
    return () => {
      motion.removeEventListener("change", onMotion);
      window.removeEventListener("resize", measure);
    };
  }, [rem]);

  return { size, reduce };
}
