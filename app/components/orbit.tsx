"use client";

import { useEffect, useRef } from "react";

const size = 780;
const center = size / 2;
const duration = 4400;

export function Orbit() {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const layer = canvas.current;
    const hero = layer?.closest<HTMLElement>(".hero");
    const ctx = layer?.getContext("2d");
    if (!layer || !ctx || !hero) return;

    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const particles = Array.from({ length: 148 }, (_, index) => ({
      phase: index * 2.4,
      depth: Math.random(),
      speed: 0.025 + Math.random() * 0.055,
    }));
    let visible = false;
    let frame = 0;
    let last = 0;
    let elapsed = 0;
    let until = 0;
    let x = center;
    let y = center;
    let targetX = x;
    let targetY = y;
    let glow = 0;
    let hovering = false;

    function render(now: number) {
      frame = 0;
      if (!ctx) return;
      const remaining = until - now;
      if (remaining <= 0) {
        ctx.clearRect(0, 0, size, size);
        last = 0;
        return;
      }
      frame = requestAnimationFrame(render);
      if (last && now - last < 1000 / 30 - 1) return;
      elapsed += last ? Math.min(now - last, 80) / 1000 : 0;
      last = now;
      x += (targetX - x) * 0.15;
      y += (targetY - y) * 0.15;
      glow += (Number(hovering) - glow) * 0.1;
      const fade = Math.min(1, remaining / 1300);
      ctx.clearRect(0, 0, size, size);
      if (glow > 0.01) {
        const light = ctx.createRadialGradient(x, y, 0, x, y, 138);
        light.addColorStop(0, "#7cdeff");
        light.addColorStop(1, "transparent");
        ctx.fillStyle = light;
        ctx.globalAlpha = 0.22 * fade * glow;
        ctx.fillRect(x - 138, y - 138, 276, 276);
      }

      // Follow the two offset lobes of the underlying artwork.
      ctx.fillStyle = "#c8f5ff";
      for (const { phase, depth, speed } of particles) {
        const angle = phase + elapsed * speed;
        const radius =
          312 + 46 * Math.cos(2 * angle + 1.2) + 96 * (depth - 0.5);
        const dx = center + radius * Math.cos(angle) - x;
        const dy = center + radius * Math.sin(angle) * 0.93 - y;
        const pull = glow * Math.max(0, 1 - (dx * dx + dy * dy) / 32000);
        const pulse = 0.5 + 0.5 * Math.sin(phase + elapsed * 2);
        ctx.globalAlpha = fade * (0.18 + 0.5 * pulse + 0.3 * pull);
        ctx.beginPath();
        ctx.arc(
          x + dx * (1 - 0.27 * pull),
          y + dy * (1 - 0.27 * pull),
          0.6 + depth + pull,
          0,
          2 * Math.PI,
        );
        ctx.fill();
      }
    }

    // A short sweep on entry or interaction, then no idle animation.
    function wake() {
      if (!visible || document.hidden || reduced.matches) return;
      until = performance.now() + duration;
      if (!frame) frame = requestAnimationFrame(render);
    }

    function leave() {
      hovering = false;
    }

    function move(event: PointerEvent) {
      if (!layer || !visible || reduced.matches) return;
      const rect = layer.getBoundingClientRect();
      if (
        event.clientX < rect.left ||
        event.clientX >= rect.right ||
        event.clientY < rect.top ||
        event.clientY >= rect.bottom
      ) {
        leave();
        return;
      }
      targetX = ((event.clientX - rect.left) / rect.width) * size;
      targetY = ((event.clientY - rect.top) / rect.height) * size;
      hovering = true;
      wake();
    }

    function stop() {
      cancelAnimationFrame(frame);
      frame = last = glow = 0;
      leave();
      ctx?.clearRect(0, 0, size, size);
    }

    function sync() {
      if (!visible || document.hidden || reduced.matches) stop();
      else wake();
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(layer);
    reduced.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    hero.addEventListener("pointermove", move, { passive: true });
    hero.addEventListener("pointerleave", leave);
    hero.addEventListener("pointercancel", leave);

    return () => {
      observer.disconnect();
      reduced.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      hero.removeEventListener("pointermove", move);
      hero.removeEventListener("pointerleave", leave);
      hero.removeEventListener("pointercancel", leave);
      stop();
    };
  }, []);

  return (
    <div className="sculpture" aria-hidden="true">
      <div className="field">
        <canvas
          ref={canvas}
          width={size}
          height={size}
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            pointerEvents: "none",
          }}
        />
      </div>
    </div>
  );
}
