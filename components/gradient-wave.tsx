"use client";

import { useEffect, useRef } from "react";
import { useTheme } from "next-themes";

export function GradientWave() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const isDark = resolvedTheme === "dark";

    // All the colors used in the website
    const colors = isDark
      ? [
          [52, 211, 153], // emerald-light (primary)
          [212, 225, 87], // gold-green-light (accent)
          [5, 150, 105], // emerald
          [163, 178, 54], // gold-green
          [110, 231, 183], // emerald-200
          [16, 185, 129], // emerald-500
        ]
      : [
          [194, 65, 12], // goldish-red (primary)
          [217, 119, 6], // amber (accent)
          [234, 88, 12], // orange-600
          [245, 158, 11], // amber-400
          [251, 146, 60], // orange-300
          [180, 83, 9], // amber-700
        ];

    // Wave config — 4 overlapping wave layers
    const waves = [
      {
        amp: 0.12,
        freq: 0.8,
        speed: 0.015,
        yOffset: 0.3,
        colorA: 0,
        colorB: 1,
      },
      {
        amp: 0.1,
        freq: 1.2,
        speed: -0.012,
        yOffset: 0.45,
        colorA: 2,
        colorB: 3,
      },
      {
        amp: 0.14,
        freq: 0.6,
        speed: 0.018,
        yOffset: 0.6,
        colorA: 4,
        colorB: 5,
      },
      {
        amp: 0.08,
        freq: 1.5,
        speed: -0.01,
        yOffset: 0.75,
        colorA: 1,
        colorB: 4,
      },
    ];

    let time = 0;
    const colorShiftSpeed = 0.003;

    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

    const getShiftedColor = (
      baseIdx: number,
      t: number,
    ): [number, number, number] => {
      const idx1 = baseIdx % colors.length;
      const idx2 = (baseIdx + 1) % colors.length;
      const shift = (Math.sin(t * colorShiftSpeed + baseIdx * 1.5) + 1) / 2;
      return [
        lerp(colors[idx1][0], colors[idx2][0], shift),
        lerp(colors[idx1][1], colors[idx2][1], shift),
        lerp(colors[idx1][2], colors[idx2][2], shift),
      ];
    };

    const animate = () => {
      const { width, height } = canvas;
      ctx.clearRect(0, 0, width, height);
      time++;

      for (const wave of waves) {
        const colA = getShiftedColor(wave.colorA, time);
        const colB = getShiftedColor(wave.colorB, time);

        const grad = ctx.createLinearGradient(0, 0, width, 0);
        const alpha = isDark ? 0.06 : 0.08;
        grad.addColorStop(
          0,
          `rgba(${colA[0] | 0},${colA[1] | 0},${colA[2] | 0},${alpha})`,
        );
        grad.addColorStop(
          0.5,
          `rgba(${colB[0] | 0},${colB[1] | 0},${colB[2] | 0},${alpha * 1.3})`,
        );
        grad.addColorStop(
          1,
          `rgba(${colA[0] | 0},${colA[1] | 0},${colA[2] | 0},${alpha})`,
        );

        ctx.beginPath();
        const baseY = height * wave.yOffset;
        ctx.moveTo(0, height);

        for (let x = 0; x <= width; x += 3) {
          const normalX = x / width;
          const y =
            baseY +
            Math.sin(normalX * Math.PI * 2 * wave.freq + time * wave.speed) *
              height *
              wave.amp +
            Math.sin(
              normalX * Math.PI * 4 * wave.freq + time * wave.speed * 0.7,
            ) *
              height *
              wave.amp *
              0.3;
          ctx.lineTo(x, y);
        }

        ctx.lineTo(width, height);
        ctx.closePath();
        ctx.fillStyle = grad;
        ctx.fill();
      }

      animRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animRef.current);
      window.removeEventListener("resize", resize);
    };
  }, [resolvedTheme]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ opacity: 0.8 }}
    />
  );
}
