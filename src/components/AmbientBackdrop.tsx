"use client";

import React, { useEffect, useRef } from "react";

interface Runner {
  laneY: number;
  x: number;
  speed: number;
  dir: 1 | -1;
  phase: number;
  ghostOffset: number;
  ghostColor: string;
}

/**
 * Full-viewport live 60fps Pac-Man Arcade Maze backdrop:
 * - Authentic Pac-Man Maze Blue (#2A3FE5 / #0088CC) horizontal corridors
 * - Glowing dotted pellets along every lane
 * - Smooth animated Pac-Man chomping pellets followed by patrolling COMSYS-palette ghosts
 * - Deep navy-black vignette keeping all Apple SF Pro text razor-sharp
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

    const runners: Runner[] = [
      {
        laneY: 0.22,
        x: width * 0.2,
        speed: 0.9,
        dir: 1,
        phase: 0,
        ghostOffset: -72,
        ghostColor: "#38BDF8",
      },
      {
        laneY: 0.56,
        x: width * 0.78,
        speed: 0.72,
        dir: -1,
        phase: 1.4,
        ghostOffset: 76,
        ghostColor: "#F4B9B0",
      },
      {
        laneY: 0.86,
        x: width * 0.45,
        speed: 0.82,
        dir: 1,
        phase: 2.8,
        ghostOffset: -70,
        ghostColor: "#0088CC",
      },
    ];

    const drawGhost = (
      x: number,
      y: number,
      r: number,
      color: string,
      dir: 1 | -1,
      time: number
    ) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.fillStyle = color;
      ctx.globalAlpha = 0.28;

      ctx.beginPath();
      ctx.arc(0, -r * 0.15, r, Math.PI, 0, false);
      ctx.lineTo(r, r * 0.9);
      const wave = Math.sin(time * 0.01) * 2.5;
      ctx.lineTo(r * 0.5, r * 0.6 + wave);
      ctx.lineTo(0, r * 0.92);
      ctx.lineTo(-r * 0.5, r * 0.6 - wave);
      ctx.lineTo(-r, r * 0.9);
      ctx.closePath();
      ctx.fill();

      // Eyes
      ctx.globalAlpha = 0.5;
      ctx.fillStyle = "#FAFAFA";
      ctx.beginPath();
      ctx.arc(-r * 0.35 + dir * 1.5, -r * 0.2, r * 0.24, 0, Math.PI * 2);
      ctx.arc(r * 0.35 + dir * 1.5, -r * 0.2, r * 0.24, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#2A3FE5";
      ctx.beginPath();
      ctx.arc(-r * 0.35 + dir * 3, -r * 0.2, r * 0.12, 0, Math.PI * 2);
      ctx.arc(r * 0.35 + dir * 3, -r * 0.2, r * 0.12, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    const draw = (time: number) => {
      ctx.clearRect(0, 0, width, height);

      // Subtle Pac-Man double maze walls framing each horizontal lane
      runners.forEach((runner) => {
        const y = runner.laneY * height;
        const laneH = 44;

        ctx.save();
        ctx.strokeStyle = "rgba(42, 63, 229, 0.22)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(0, y - laneH / 2);
        ctx.lineTo(width, y - laneH / 2);
        ctx.moveTo(0, y + laneH / 2);
        ctx.lineTo(width, y + laneH / 2);
        ctx.stroke();

        // Pellet trail ahead of Pac-Man
        const gap = 36;
        for (let px = 18; px < width; px += gap) {
          const isAhead =
            runner.dir === 1 ? px > runner.x + 8 : px < runner.x - 8;
          const isPowerPellet = Math.round(px / gap) % 10 === 0;
          if (!isAhead) continue;

          ctx.fillStyle = isPowerPellet
            ? `rgba(255, 204, 0, ${0.28 + Math.sin(time * 0.006 + px) * 0.14})`
            : "rgba(255, 204, 0, 0.16)";
          ctx.beginPath();
          ctx.arc(px, y, isPowerPellet ? 5.2 : 2.2, 0, Math.PI * 2);
          ctx.fill();
        }

        // Move Pac-Man
        if (!prefersReduced) {
          runner.x += runner.speed * runner.dir;
          if (runner.dir === 1 && runner.x > width + 110) runner.x = -90;
          if (runner.dir === -1 && runner.x < -110) runner.x = width + 90;
        }

        // Draw Pac-Man
        const mouth = 0.08 + Math.abs(Math.sin(time * 0.011 + runner.phase)) * 0.42;
        const angle = runner.dir === 1 ? 0 : Math.PI;
        ctx.fillStyle = "rgba(255, 204, 0, 0.34)";
        ctx.beginPath();
        ctx.moveTo(runner.x, y);
        ctx.arc(runner.x, y, 14, angle + mouth, angle + Math.PI * 2 - mouth, false);
        ctx.closePath();
        ctx.fill();

        // Trailing Ghost
        drawGhost(
          runner.x + runner.ghostOffset,
          y,
          12,
          runner.ghostColor,
          runner.dir,
          time
        );

        ctx.restore();
      });

      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    window.addEventListener("resize", resize);
    rafId = window.requestAnimationFrame(draw);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <div
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#00060D]"
      aria-hidden="true"
    >
      {/* Subtle COMSYS Blue & Maze Blue ambient glow pools */}
      <div className="absolute -top-40 left-[12%] h-[460px] w-[620px] rounded-full bg-[#2A3FE5]/22 blur-[140px]" />
      <div className="absolute top-[42%] -right-32 h-[420px] w-[420px] rounded-full bg-[#0088CC]/20 blur-[130px]" />
      <div className="absolute -bottom-40 left-[25%] h-[420px] w-[520px] rounded-full bg-[#E0BE53]/12 blur-[140px]" />

      {/* Subtle dotted arcade pellet backdrop */}
      <div className="pellet-grid absolute inset-0 opacity-45" />

      {/* Live 60fps Pac-Man maze canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

      {/* Calm readability vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_85%_80%_at_50%_45%,rgba(0,6,13,0.16)_0%,rgba(0,6,13,0.72)_100%)]" />
    </div>
  );
}
