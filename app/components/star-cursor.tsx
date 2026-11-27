import { useEffect, useRef, type RefObject } from "react";
import styles from "./star-cursor.module.css";

const actions = 'a[href], button, [role="button"], [role="link"], [role="menuitem"], [role="tab"]';
const nativeControls = 'input, textarea, select, [contenteditable], [disabled], [aria-disabled="true"]';
const readableText = "p, h1, h2, h3, h4, h5, h6, label";

export default function StarCursor({ scopeRef }: { scopeRef: RefObject<HTMLElement> }) {
  const markerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scope = scopeRef.current;
    const marker = markerRef.current;
    if (!scope || !marker) return;

    const supportsCursor = window.matchMedia(
      "(any-hover: hover) and (any-pointer: fine) and (prefers-reduced-motion: no-preference) and (forced-colors: none)",
    );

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

      const action = target.closest(actions);
      if (target.closest(nativeControls) || (!action && target.closest(readableText))) {
        hide();
        return;
      }

      marker.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
      const mode = action ? "action" : "aim";
      if (scope.dataset.starCursor !== mode) scope.dataset.starCursor = mode;
    };

    const press = (event: PointerEvent) => {
      if (event.button !== 0) return;
      move(event);
      if (!scope.dataset.starCursor) return;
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
  }, [scopeRef]);

  return (
    <div ref={markerRef} className={styles.marker} aria-hidden="true">
      <span className={styles.glyph} />
    </div>
  );
}
