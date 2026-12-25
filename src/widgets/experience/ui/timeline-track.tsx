"use client";

import { Children, useEffect, useRef, type ReactNode } from "react";
import styles from "./experience-timeline.module.css";

export function TimelineTrack({ children }: { children: ReactNode }) {
  const count = Children.count(children);
  const cursor = useRef<HTMLSpanElement>(null);
  const entries = useRef<HTMLOListElement>(null);

  useEffect(() => {
    if (!cursor.current || !entries.current) return;
    const dot = cursor.current;
    const markers = entries.current.querySelectorAll(`.${styles.pulse}`);
    const motion = matchMedia("(prefers-reduced-motion: no-preference)");
    let observer: IntersectionObserver | undefined;

    function disconnect() {
      observer?.disconnect();
      markers.forEach((marker) => marker.getAnimations().forEach((animation) => animation.cancel()));
    }

    function observe() {
      disconnect();
      if (!motion.matches) return;

      const offset = Math.round(parseFloat(getComputedStyle(dot).top));
      if (!Number.isFinite(offset)) return;

      // Place the lower edge at the sticky dot and keep the upper edge offscreen.
      const seen = new WeakSet<Element>();
      observer = new IntersectionObserver((changes) => {
        for (const { target, boundingClientRect } of changes) {
          if (!seen.has(target)) {
            seen.add(target);
            continue;
          }
          if (boundingClientRect.top < 0 || target.getAnimations().length) continue;

          target.animate(
            [{ transform: "scale(.32)", opacity: 1 }, { transform: "scale(1)", opacity: 0 }],
            { duration: 540, easing: "cubic-bezier(.2,.5,.4,1)" },
          );
        }
      }, { rootMargin: `${window.innerHeight}px 0px ${offset - window.innerHeight}px 0px` });
      for (const marker of markers) observer.observe(marker);
    }

    observe();
    window.addEventListener("resize", observe);
    motion.addEventListener("change", observe);
    return () => {
      disconnect();
      window.removeEventListener("resize", observe);
      motion.removeEventListener("change", observe);
    };
  }, [count]);

  return (
    <div className={styles.timeline} style={{ gridTemplateRows: `repeat(${count}, auto)` }}>
      {count > 1 && (
        <div className={styles.rail} aria-hidden>
          <div className={styles.track}><span /></div>
          <span ref={cursor} className={styles.cursor} />
        </div>
      )}
      <ol ref={entries} className={styles.entries} role="list">{children}</ol>
    </div>
  );
}
