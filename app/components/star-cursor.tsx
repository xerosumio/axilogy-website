"use client";

import { useEffect, useRef } from "react";
import { cursorActionTargets, isOverSelectableText, nativeControlTargets } from "./cursor-target";
import styles from "./star-cursor.module.css";

export default function StarCursor() {
  const markerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scope = document.body;
    const marker = markerRef.current;
    if (!scope || !marker) return;

    const supportsCursor = window.matchMedia(
      "(any-hover: hover) and (any-pointer: fine) and (prefers-reduced-motion: no-preference) and (forced-colors: none)",
    );

    const textRange = document.createRange();
    let releaseTimer: number | undefined;

    const clearPress = () => {
      window.clearTimeout(releaseTimer);
      releaseTimer = undefined;
      delete marker.dataset.pressed;
    };

    const release = (event: PointerEvent) => {
      if (event.button !== 0 || marker.dataset.pressed === undefined) return;
      window.clearTimeout(releaseTimer);
      releaseTimer = window.setTimeout(clearPress, 75);
    };

    const hide = () => {
      delete scope.dataset.starCursor;
      clearPress();
    };

    const move = (event: PointerEvent) => {
      const target = event.target;
      if (!supportsCursor.matches || event.pointerType !== "mouse" || !(target instanceof Element)) {
        hide();
        return;
      }

      const action = target.closest(cursorActionTargets) && !target.closest("[data-cursor-neutral]");
      if (target.closest(nativeControlTargets)) {
        hide();
        return;
      }

      marker.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
      const overText = !action && isOverSelectableText(target, event.clientX, event.clientY, textRange);
      const mode = action ? "action" : overText ? "text" : "aim";
      if (scope.dataset.starCursor !== mode) {
        if (mode === "text") clearPress();
        scope.dataset.starCursor = mode;
      }
    };

    const press = (event: PointerEvent) => {
      if (event.button !== 0) return;
      move(event);
      if (!scope.dataset.starCursor || scope.dataset.starCursor === "text") return;
      clearPress();
      marker.dataset.pressed = "";
    };

    scope.addEventListener("pointermove", move, { passive: true });
    scope.addEventListener("pointerdown", press, { passive: true });
    scope.addEventListener("pointerleave", hide);
    scope.addEventListener("pointercancel", hide);
    window.addEventListener("pointerup", release);
    window.addEventListener("blur", hide);
    supportsCursor.addEventListener("change", hide);

    return () => {
      hide();
      scope.removeEventListener("pointermove", move);
      scope.removeEventListener("pointerdown", press);
      scope.removeEventListener("pointerleave", hide);
      scope.removeEventListener("pointercancel", hide);
      window.removeEventListener("pointerup", release);
      window.removeEventListener("blur", hide);
      supportsCursor.removeEventListener("change", hide);
    };
  }, []);

  return (
    <div ref={markerRef} className={styles.marker} aria-hidden="true">
      <span className={styles.glyph} />
      <span className={styles.textGlyph} />
    </div>
  );
}
