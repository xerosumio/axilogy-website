"use client";

import { useEffect, useRef } from "react";
import styles from "./starfield.module.css";

const starColors = ["#e4f3ff", "#9edaff", "#edc9ff"];
const minimumVisibleRatio = 0.01;

// Ease in when the seam enters the viewport and settle when it reaches the top.
function smoothProgress(seamTop: number, viewportHeight: number) {
  const progress = Math.max(0, Math.min(1, 1 - seamTop / Math.max(1, viewportHeight)));
  return progress * progress * (3 - 2 * progress);
}

export default function Starfield({
  hero = false,
  scrollParallax = false,
  entryGlow = false,
  continuous = false,
}: { hero?: boolean; scrollParallax?: boolean; entryGlow?: boolean; continuous?: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const entryGlowRef = useRef<HTMLSpanElement>(null);
  const bridgesOpening = hero && scrollParallax && !continuous;
  const canvasHeightClass = bridgesOpening ? styles.openingOutgoingStars : "h-full";
  const canvasFadeClass = scrollParallax && !hero && !continuous ? styles.openingIncomingStars : "";

  useEffect(() => {
    const canvas = canvasRef.current;
    const glow = entryGlowRef.current;
    const surface = canvas?.closest<HTMLElement>(continuous ? "[data-continuous-sky]" : "section, footer");
    const context = canvas?.getContext("2d");
    if (!surface || !canvas || !context) return;

    const viewport = continuous ? canvas : surface;
    const openingDestination = continuous ? surface.querySelector("#ai-services") : null;
    const ambient = continuous ? canvas.parentElement?.querySelector<HTMLElement>("[data-opening-nebula]") : null;
    const chapters = continuous
      ? Array.from(surface.children).filter(child => child.matches("section, footer")).slice(2)
      : [];
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finePointer = window.matchMedia("(any-hover: hover) and (any-pointer: fine)");
    const stars = Array.from({ length: hero ? 108 : 76 }, () => ({
      x: Math.random(),
      y: Math.random(),
      depth: 0.2 + Math.random() * 0.8,
      phase: Math.random() * Math.PI * 2,
      color: starColors[Math.floor(Math.random() * starColors.length)],
    }));

    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0, strength: 0, inside: false };
    let width = 0;
    let height = 0;
    let sectionHeight = 0;
    let count = 0;
    let onScreen = false;
    let frame: number | undefined;
    let lastDraw: number | undefined;
    let elapsed = 0;
    let lastScrollY: number | undefined;
    let lastViewportHeight = 0;
    let transitionProgress = 0;
    let chapterGlint = 0;

    function updateScrollEffects() {
      if (!scrollParallax && !glow) return 0;

      const { scrollY, innerHeight } = window;
      const compact = width < 768 || !finePointer.matches;
      if (scrollY !== lastScrollY || innerHeight !== lastViewportHeight) {
        lastScrollY = scrollY;
        lastViewportHeight = innerHeight;
        const bounds = (openingDestination ?? surface!).getBoundingClientRect();
        const seam = hero && !openingDestination ? bounds.bottom : bounds.top;
        transitionProgress = smoothProgress(seam, innerHeight);
        if (ambient) {
          const opacity = String(Math.round(1000 - 280 * transitionProgress) / 1000);
          if (ambient.style.opacity !== opacity) ambient.style.opacity = opacity;
        }

        // Put the chapter cue on stars in the common layer instead of a section panel.
        chapterGlint = 0;
        for (const chapter of chapters) {
          const progress = smoothProgress(chapter.getBoundingClientRect().top, innerHeight);
          chapterGlint = Math.max(chapterGlint, 4 * progress * (1 - progress));
        }
        chapterGlint *= compact ? 0.065 : 0.16;

        if (glow) {
          const strength = 4 * transitionProgress * (1 - transitionProgress);
          const opacity = String(Math.round(strength * (compact ? 500 : 1000)) / 1000);
          if (glow.style.opacity !== opacity) glow.style.opacity = opacity;
        }
      }

      return scrollParallax ? transitionProgress * (compact ? 8 : 64) : 0;
    }

    function draw(ctx: CanvasRenderingContext2D, time: number) {
      ctx.clearRect(0, 0, width, height);
      pointer.x += (pointer.targetX - pointer.x) * 0.2;
      pointer.y += (pointer.targetY - pointer.y) * 0.2;
      pointer.strength += (Number(pointer.inside) - pointer.strength) * 0.15;

      const active = pointer.strength > 0.01;
      const radius = 174;
      if (active) {
        const glow = ctx.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, radius);
        glow.addColorStop(0, `rgba(92, 181, 255, ${pointer.strength * (hero ? 0.2 : 0.15)})`);
        glow.addColorStop(1, "rgba(92, 181, 255, 0)");
        ctx.fillStyle = glow;
        ctx.fillRect(pointer.x - radius, pointer.y - radius, radius * 2, radius * 2);
      }

      const scrollShift = updateScrollEffects();
      const margin = 28;
      const verticalSpan = height + margin * 2;
      for (let index = 0; index < count; index++) {
        const { x, y, depth, phase, color } = stars[index];
        let starX = (x * width + time * depth * 18) % (width + margin * 2) - margin;
        let starY = (y * height + time * depth * 6 - scrollShift * depth * depth + verticalSpan) % verticalSpan - margin;
        let influence = 0;

        if (active) {
          // Nearer stars move farther, with a local push around the pointer.
          starX -= (pointer.x / width - 0.5) * 22 * depth * pointer.strength;
          starY -= (pointer.y / height - 0.5) * 16 * depth * pointer.strength;
          const dx = starX - pointer.x;
          const dy = starY - pointer.y;
          const distance = Math.hypot(dx, dy);
          influence = Math.max(0, 1 - distance / radius) * pointer.strength;
          const push = (influence * depth * 45) / Math.max(1, distance);
          starX += dx * push;
          starY += dy * push;
        }

        if (bridgesOpening && starY >= sectionHeight && depth < 0.68) continue;
        const glint = index % 6 === 0 ? chapterGlint * depth : 0;
        ctx.globalAlpha = Math.min(0.96, 0.14 + depth * 0.48 + Math.sin(time * 1.7 + phase) * 0.1 + influence * 0.35 + glint);
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(starX, starY, 0.45 + depth * 1.18 + influence * 0.6, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      const meteor = (time % 11 - 0.8) / 1.05;
      if (hero && (!continuous || transitionProgress < 1) && finePointer.matches && meteor > 0 && meteor < 1) {
        const x = width * (0.67 + 0.25 * meteor);
        const y = height * (0.13 + 0.23 * meteor);
        const length = Math.min(124, width * 0.12) * Math.sin(meteor * Math.PI);
        const trail = ctx.createLinearGradient(x - length, y - length * 0.42, x, y);
        trail.addColorStop(0, "rgba(137, 195, 255, 0)");
        trail.addColorStop(1, "rgba(214, 242, 255, 0.85)");
        ctx.strokeStyle = trail;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(x - length, y - length * 0.42);
        ctx.lineTo(x, y);
        ctx.stroke();
      }
    }

    function tick(now: number) {
      const interval = 1000 / (finePointer.matches && (!continuous || width >= 768) ? 30 : 20);
      if (lastDraw === undefined || now - lastDraw >= interval - 1) {
        if (lastDraw !== undefined) elapsed += Math.min(now - lastDraw, 100) / 1000;
        lastDraw = now;
        draw(context!, elapsed);
      }
      frame = window.requestAnimationFrame(tick);
    }

    function syncAnimation() {
      const shouldAnimate = onScreen && width > 0 && height > 0 && !document.hidden && !reducedMotion.matches;
      if (shouldAnimate) {
        const desktop = finePointer.matches && (!continuous || width >= 768);
        const scale = Math.min(window.devicePixelRatio || 1, desktop ? 1.5 : 1, Math.sqrt(2_000_000 / (width * height)));
        const pixelWidth = Math.max(1, Math.floor(width * scale));
        const pixelHeight = Math.max(1, Math.floor(height * scale));
        if (canvas!.width !== pixelWidth || canvas!.height !== pixelHeight) {
          canvas!.width = pixelWidth;
          canvas!.height = pixelHeight;
          context!.setTransform(pixelWidth / width, 0, 0, pixelHeight / height, 0, 0);
        }
        count = Math.min(desktop ? stars.length : 34, Math.max(18, Math.round((width * height) / 10400)));
        if (frame === undefined) frame = window.requestAnimationFrame(tick);
        return;
      }
      if (frame !== undefined) window.cancelAnimationFrame(frame);
      frame = undefined;
      lastDraw = undefined;
      lastScrollY = undefined;
      pointer.inside = false;
      pointer.strength = 0;
      if (glow) glow.style.opacity = "0";
      chapterGlint = 0;
      // Release full-size backing buffers for offscreen or disabled sections.
      if (canvas!.width > 0 || canvas!.height > 0) {
        canvas!.width = 0;
        canvas!.height = 0;
      }
    }

    function resize() {
      lastScrollY = undefined;
      width = canvas!.clientWidth;
      height = canvas!.clientHeight;
      sectionHeight = bridgesOpening ? surface!.clientHeight : height;
      syncAnimation();
    }

    function movePointer(event: PointerEvent) {
      if (frame === undefined || !finePointer.matches || event.pointerType === "touch") return;
      const bounds = viewport.getBoundingClientRect();
      pointer.targetX = event.clientX - bounds.left;
      pointer.targetY = event.clientY - bounds.top;
      if (!pointer.inside) {
        pointer.x = pointer.targetX;
        pointer.y = pointer.targetY;
      }
      pointer.inside = true;
    }

    function leavePointer() {
      pointer.inside = false;
    }

    function changePointerMode() {
      leavePointer();
      resize();
    }

    const resizeObserver = new ResizeObserver(resize);
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      onScreen = entry.intersectionRatio >= minimumVisibleRatio;
      syncAnimation();
    }, { threshold: minimumVisibleRatio });
    resizeObserver.observe(viewport);
    visibilityObserver.observe(bridgesOpening || continuous ? canvas : surface);
    resize();
    surface.addEventListener("pointermove", movePointer, { passive: true });
    surface.addEventListener("pointerleave", leavePointer);
    document.addEventListener("visibilitychange", syncAnimation);
    reducedMotion.addEventListener("change", syncAnimation);
    finePointer.addEventListener("change", changePointerMode);

    return () => {
      if (frame !== undefined) window.cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      surface.removeEventListener("pointermove", movePointer);
      surface.removeEventListener("pointerleave", leavePointer);
      document.removeEventListener("visibilitychange", syncAnimation);
      reducedMotion.removeEventListener("change", syncAnimation);
      finePointer.removeEventListener("change", changePointerMode);
    };
  }, [hero, scrollParallax, entryGlow, bridgesOpening, continuous]);

  return (
    <>
      {entryGlow && <span ref={entryGlowRef} className={styles.entryGlow} aria-hidden="true" />}
      <canvas
        ref={canvasRef}
        width={0}
        height={0}
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 z-10 w-full ${canvasHeightClass} ${canvasFadeClass}`}
      />
    </>
  );
}
