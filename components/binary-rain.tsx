"use client";

import { useEffect, useRef } from "react";

/**
 * Canvas "binary rain" backdrop. Sits behind every route, never intercepts
 * clicks, and stops entirely under prefers-reduced-motion. Redraws on resize
 * and pauses when the tab is hidden so it costs nothing in the background.
 */
export function BinaryRain({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;

    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const fontSize = 14;
    let columns = 0;
    let drops: number[] = [];
    let frame = 0;
    let raf = 0;

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      columns = Math.ceil(window.innerWidth / fontSize);
      drops = Array.from({ length: columns }, () =>
        Math.floor((Math.random() * window.innerHeight) / fontSize)
      );
    };

    const draw = () => {
      raf = window.requestAnimationFrame(draw);
      // Throttle to roughly 20fps — the effect is ambient, not a game loop
      if (frame++ % 3 !== 0) return;

      const { innerWidth: w, innerHeight: h } = window;
      const styles = getComputedStyle(document.documentElement);
      const background = styles.getPropertyValue("--background").trim();
      const accent = styles.getPropertyValue("--accent").trim();

      ctx.fillStyle = `rgba(${background.split(" ").join(",")}, 0.09)`;
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = `rgba(${accent.split(" ").join(",")}, 0.55)`;
      ctx.font = `${fontSize}px ui-monospace, monospace`;

      drops.forEach((y, i) => {
        ctx.fillText(Math.random() > 0.5 ? "1" : "0", i * fontSize, y * fontSize);
        drops[i] = y * fontSize > h && Math.random() > 0.975 ? 0 : y + 1;
      });
    };

    const onVisibility = () => {
      window.cancelAnimationFrame(raf);
      if (!document.hidden) raf = window.requestAnimationFrame(draw);
    };

    resize();
    raf = window.requestAnimationFrame(draw);
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className={className} />;
}
