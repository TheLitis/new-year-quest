"use client";

import { useEffect, useRef } from "react";
import { usePreferences } from "@/components/PreferencesProvider";

type Flake = {
  x: number;
  y: number;
  radius: number;
  speed: number;
  drift: number;
};

export function SnowCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { reduceMotion } = usePreferences();

  useEffect(() => {
    if (reduceMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;

    let animationFrame = 0;
    let flakes: Flake[] = [];
    let width = 0;
    let height = 0;

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const ratio = window.devicePixelRatio || 1;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      const count = Math.min(140, Math.floor(width / 8));
      flakes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: 0.8 + Math.random() * 1.8,
        speed: 0.4 + Math.random() * 1.2,
        drift: (Math.random() - 0.5) * 0.6,
      }));
    };

    const tick = () => {
      context.clearRect(0, 0, width, height);
      context.fillStyle = "rgba(255, 255, 255, 0.75)";
      flakes.forEach((flake) => {
        flake.y += flake.speed;
        flake.x += flake.drift;
        if (flake.y > height + 5) {
          flake.y = -5;
          flake.x = Math.random() * width;
        }
        if (flake.x > width + 5) {
          flake.x = -5;
        }
        if (flake.x < -5) {
          flake.x = width + 5;
        }
        context.beginPath();
        context.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
        context.fill();
      });
      animationFrame = window.requestAnimationFrame(tick);
    };

    handleResize();
    tick();
    window.addEventListener("resize", handleResize);

    return () => {
      window.cancelAnimationFrame(animationFrame);
      window.removeEventListener("resize", handleResize);
    };
  }, [reduceMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 opacity-80 reduce-motion:hidden"
    />
  );
}
