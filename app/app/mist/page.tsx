"use client";

import { useEffect, useRef } from "react";
import { Shell } from "@/components/shell";

export default function MistPage() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;
    let x = 0.5;
    let y = 0.4;
    let frame = 0;

    const draw = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width;
      canvas.height = rect.height;
      const cx = x * canvas.width;
      const cy = y * canvas.height;
      const gradient = context.createRadialGradient(cx, cy, 20, cx, cy, canvas.width * 0.45);
      gradient.addColorStop(0, "rgba(255,255,255,0.95)");
      gradient.addColorStop(0.35, "rgba(214, 206, 190, 0.55)");
      gradient.addColorStop(1, "rgba(196, 188, 172, 0)");
      context.fillStyle = "#d9d3c8";
      context.fillRect(0, 0, canvas.width, canvas.height);
      context.fillStyle = gradient;
      context.fillRect(0, 0, canvas.width, canvas.height);
      frame = requestAnimationFrame(draw);
    };
    draw();

    const move = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      x = (event.clientX - rect.left) / rect.width;
      y = (event.clientY - rect.top) / rect.height;
    };
    canvas.addEventListener("pointermove", move);
    return () => {
      cancelAnimationFrame(frame);
      canvas.removeEventListener("pointermove", move);
    };
  }, []);

  return (
    <Shell>
      <section className="lede">
        <div className="lede-narrow">
          <p className="drop">Interactive mist and refracted light, revealed by touch.</p>
        </div>
      </section>
      <div className="mist">
        <canvas ref={ref} aria-label="Mist" />
      </div>
    </Shell>
  );
}
