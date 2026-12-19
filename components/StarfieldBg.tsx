'use client';

import React, { useEffect, useRef } from 'react';

type Star = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  baseAlpha: number;
  twinkleSpeed: number;
  phase: number;
  depth: number;
  color: string;
  bokeh: boolean;
};

export function StarfieldBg() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let rafId = 0;
    let stars: Star[] = [];
    let scrollY = window.scrollY;
    let smoothScroll = scrollY;
    let pointerX = 0;
    let pointerY = 0;
    let targetX = 0;
    let targetY = 0;

    // Pure neutral white / silver star palette (no yellow/amber tint)
    const starColors = [
      '255,255,255',
      '255,255,255',
      '244,245,248',
      '232,236,244',
      '220,226,238'
    ];

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const buildStars = () => {
      const area = width * height;
      const count = Math.max(180, Math.min(460, Math.floor(area / 3400)));
      stars = Array.from({ length: count }, () => {
        const isBokeh = Math.random() < 0.09;
        const isBright = !isBokeh && Math.random() < 0.1;
        const depth = isBokeh ? Math.random() * 0.3 + 0.12 : Math.random() * 0.65 + 0.15;
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (0.04 + Math.random() * 0.1) * depth * (Math.random() < 0.5 ? 1 : 0.65),
          vy: (-0.06 - Math.random() * 0.14) * depth,
          r: isBokeh
            ? Math.random() * 6 + 3.2
            : isBright
            ? Math.random() * 1.15 + 1.05
            : Math.random() * 0.8 + 0.35,
          baseAlpha: isBokeh
            ? Math.random() * 0.24 + 0.12
            : isBright
            ? Math.random() * 0.25 + 0.75
            : Math.random() * 0.4 + 0.36,
          twinkleSpeed: Math.random() * 0.002 + 0.0006,
          phase: Math.random() * Math.PI * 2,
          depth,
          color: isBokeh
            ? '240,242,248'
            : starColors[Math.floor(Math.random() * starColors.length)],
          bokeh: isBokeh
        };
      });
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildStars();
    };

    const onScroll = () => {
      scrollY = window.scrollY;
    };

    const onMouseMove = (e: MouseEvent) => {
      targetX = (e.clientX / Math.max(width, 1) - 0.5) * 14;
      targetY = (e.clientY / Math.max(height, 1) - 0.5) * 10;
    };

    const render = (now: number) => {
      smoothScroll += (scrollY - smoothScroll) * 0.08;
      pointerX += (targetX - pointerX) * 0.04;
      pointerY += (targetY - pointerY) * 0.04;

      ctx.clearRect(0, 0, width, height);

      // Subtle breathing neutral mist drift (no yellow tint)
      if (!reducedMotion) {
        const gx1 = width * (0.16 + Math.sin(now * 0.00018) * 0.04) - pointerX * 0.25;
        const gy1 = height * (0.6 + Math.cos(now * 0.00015) * 0.04) - pointerY * 0.2;
        const dust1 = ctx.createRadialGradient(gx1, gy1, 0, gx1, gy1, Math.max(width, height) * 0.42);
        dust1.addColorStop(0, 'rgba(255, 255, 255, 0.035)');
        dust1.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = dust1;
        ctx.fillRect(0, 0, width, height);

        const gx2 = width * (0.84 + Math.cos(now * 0.00016) * 0.04) - pointerX * 0.2;
        const gy2 = height * (0.3 + Math.sin(now * 0.00014) * 0.04) - pointerY * 0.15;
        const dust2 = ctx.createRadialGradient(gx2, gy2, 0, gx2, gy2, Math.max(width, height) * 0.38);
        dust2.addColorStop(0, 'rgba(220, 224, 232, 0.028)');
        dust2.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = dust2;
        ctx.fillRect(0, 0, width, height);
      }

      for (const s of stars) {
        if (!reducedMotion) {
          s.x += s.vx;
          s.y += s.vy;
          if (s.x > width + 20) s.x = -20;
          if (s.x < -20) s.x = width + 20;
          if (s.y < -20) s.y = height + 20;
          if (s.y > height + 20) s.y = -20;
        }

        const twinkle = reducedMotion ? 1 : 0.65 + 0.35 * Math.sin(now * s.twinkleSpeed + s.phase);
        const rawX = s.x - pointerX * s.depth;
        const rawY = s.y - smoothScroll * s.depth * 0.16 - pointerY * s.depth;

        const x = ((rawX % width) + width) % width;
        const y = ((rawY % height) + height) % height;
        const alpha = s.baseAlpha * twinkle;

        if (s.bokeh) {
          const grad = ctx.createRadialGradient(x, y, 0, x, y, s.r);
          grad.addColorStop(0, `rgba(${s.color}, ${alpha.toFixed(3)})`);
          grad.addColorStop(0.55, `rgba(${s.color}, ${(alpha * 0.45).toFixed(3)})`);
          grad.addColorStop(1, `rgba(${s.color}, 0)`);
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(x, y, s.r, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = `rgba(${s.color}, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(x, y, s.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      rafId = requestAnimationFrame(render);
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('mousemove', onMouseMove);
    };
  }, []);

  return (
    <div className="space-backdrop" aria-hidden="true">
      <canvas ref={canvasRef} className="starfield" />
    </div>
  );
}
