"use client";

import { useEffect, useRef } from "react";
import { playClickSound } from "./click-sound";
import { cursorActionTargets, isOverSelectableText, nativeControlTargets } from "./cursor-target";
import styles from "./background-click.module.css";

const excludedTargets = [
  cursorActionTargets, nativeControlTargets, "label", "summary", '[role="dialog"]',
].join(",");
const rippleSlots = Array.from({ length: 8 }, (_, index) => index);

export default function BackgroundClick() {
  const layerRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const layer = layerRef.current;
    if (!layer) return;
    const ripples = layer.querySelectorAll<HTMLSpanElement>("[data-background-ripple]");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const textRange = document.createRange();
    const animations: Animation[] = [];
    let nextRipple = 0;

    function showRipple(event: MouseEvent) {
      const target = event.target;
      if (event.button !== 0 || event.detail === 0 || event.defaultPrevented ||
          !(target instanceof Element) || !target.closest("main, footer, header, nav") ||
          target.closest(excludedTargets) || document.getSelection()?.type === "Range" ||
          isOverSelectableText(target, event.clientX, event.clientY, textRange)) return;

      playClickSound(0.046);
      if (reducedMotion.matches) return;

      const index = nextRipple;
      nextRipple = (index + 1) % ripples.length;
      const ripple = ripples[index];
      const touch = "pointerType" in event && event.pointerType === "touch";
      ripple.style.left = `${event.clientX}px`;
      ripple.style.top = `${event.clientY}px`;
      animations[index]?.cancel();
      animations[index] = ripple.animate(
        [
          { opacity: touch ? 0.38 : 0.52, transform: "translate(-50%, -50%) scale(0.47)" },
          { opacity: 0, transform: `translate(-50%, -50%) scale(${touch ? 1.05 : 1.3})` },
        ],
        { duration: 235, easing: "cubic-bezier(.18,.55,.38,1)" },
      );
    }

    function clearRipples() { animations.forEach(animation => animation.cancel()); }
    document.addEventListener("click", showRipple);
    reducedMotion.addEventListener("change", clearRipples);
    return () => {
      clearRipples();
      document.removeEventListener("click", showRipple);
      reducedMotion.removeEventListener("change", clearRipples);
    };
  }, []);

  return (
    <span ref={layerRef} aria-hidden="true">
      {rippleSlots.map(index => <span key={index} className={styles.ripple} data-background-ripple />)}
    </span>
  );
}
