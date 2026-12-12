"use client";

import { useEffect, useState, type ComponentType } from "react";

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

  if (!Pen) return null;

  return (
    <span
      className={sign ? "pen pen-sign" : inline ? "pen pen-inline" : "pen"}
      style={{ fontSize: `${rem}rem` }}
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
