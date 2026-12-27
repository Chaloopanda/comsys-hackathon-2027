"use client";

import React, { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  isGold: boolean;
  phase: number;
}

/**
 * Full-viewport ambient motion backdrop combining:
 * - Slowly drifting liquid COMSYS Blue (#0088CC), Sky (#38BDF8) & Trust Gold (#E0BE53) aurora orbs
 * - 60fps HTML5 Canvas optical neural-mesh particles with subtle wave drift & mouse parallax
 * - Risograph halftone dot texture for tactile depth behind liquid-glass panels
 */
export function AmbientBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let rafId = 0;
    const pointer = { x: width * 0.5, y: height * 0.4, active: false };

    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const count = Math.min(Math.max(Math.floor((width * height) / 22000), 34), 68);
    const particles: Particle[] = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.36,
      vy: (Math.random() - 0.5) * 0.36,
      r: 1.4 + Math.random() * 2.1,
      isGold: i % 4 === 0,
      phase: Math.random() * Math.PI * 2,
    }));

    const onPointerMove = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };

    const draw = (time: number) => {
      ctx.clearRect(0, 0, width, height);

      // Animated subtle optical scan ribbons echoing image dehazing
      const ribbonY1 = (Math.sin(time * 0.00032) * 0.28 + 0.35) * height;
      const ribbonY2 = (Math.cos(time * 0.00026) * 0.25 + 0.72) * height;

      ctx.save();
      ctx.beginPath();
      for (let x = 0; x <= width; x += 28) {
        const y =
          ribbonY1 +
          Math.sin(x * 0.0045 + time * 0.00065) * 42 +
          Math.cos(x * 0.002 - time * 0.0004) * 18;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = "rgba(56, 189, 248, 0.14)";
      ctx.lineWidth = 1.4;
      ctx.stroke();

      ctx.beginPath();
      for (let x = 0; x <= width; x += 28) {
        const y =
          ribbonY2 +
          Math.cos(x * 0.004 - time * 0.0005) * 38 +
          Math.sin(x * 0.0024 + time * 0.00045) * 16;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = "rgba(224, 190, 83, 0.13)";
      ctx.lineWidth = 1.25;
      ctx.stroke();
      ctx.restore();

      // Move & connect particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (!prefersReduced) {
          p.x += p.vx;
          p.y += p.vy + Math.sin(time * 0.0007 + p.phase) * 0.08;
        }
        if (p.x < -12) p.x = width + 12;
        if (p.x > width + 12) p.x = -12;
        if (p.y < -12) p.y = height + 12;
        if (p.y > height + 12) p.y = -12;

        // Subtle attraction line to pointer
        if (pointer.active) {
          const dx = pointer.x - p.x;
          const dy = pointer.y - p.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 170) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.strokeStyle = p.isGold
              ? `rgba(224, 190, 83, ${(1 - dist / 170) * 0.28})`
              : `rgba(56, 189, 248, ${(1 - dist / 170) * 0.24})`;
            ctx.lineWidth = 0.85;
            ctx.stroke();
          }
        }

        // Connect neighboring nodes
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 145) {
            const alpha = (1 - dist / 145) * 0.16;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle =
              p.isGold || q.isGold
                ? `rgba(224, 190, 83, ${alpha})`
                : `rgba(0, 136, 204, ${alpha * 1.3})`;
            ctx.lineWidth = 0.75;
            ctx.stroke();
          }
        }

        // Draw node
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.isGold
          ? "rgba(224, 190, 83, 0.72)"
          : "rgba(56, 189, 248, 0.62)";
        ctx.fill();
      }

      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    rafId = window.requestAnimationFrame(draw);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, []);

  return (
    <div
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#011523]"
      aria-hidden="true"
    >
      {/* Drifting Liquid Aurora Orbs in authentic COMSYS palette */}
      <div className="orb-blue absolute -top-32 -left-32 h-[540px] w-[540px] rounded-full bg-[#0088cc]/38 blur-[110px]" />
      <div className="orb-gold absolute top-[24%] -right-24 h-[460px] w-[460px] rounded-full bg-[#e0be53]/26 blur-[120px]" />
      <div className="orb-sky absolute -bottom-36 left-[28%] h-[500px] w-[560px] rounded-full bg-[#38bdf8]/24 blur-[120px]" />

      {/* Deep navy vignette so text contrast stays razor-sharp */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(1,21,35,0.22)_0%,rgba(1,14,24,0.78)_100%)]" />

      {/* Live 60fps canvas neural / optical wave layer */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

      {/* Subtle Risograph halftone dot texture */}
      <div className="riso-halftone absolute inset-0 opacity-45" />
    </div>
  );
}
