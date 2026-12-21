import { useEffect, useRef } from "react";

export type Variant = "loop" | "frame";

// Cover the gap between the last pixel steps of inertial scrolling.
const SCROLL_END_FALLBACK_MS = 220;

async function loadScene(variant: Variant) {
  return variant === "frame" ? (await import("./frame")).frame : (await import("./loop")).loop;
}

export function useTitanium(variant: Variant) {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const output = canvas.current!;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let renderer: ReturnType<typeof import("./renderer").createRenderer> = null;
    let disposed = false;
    let loading = false;
    let failed = false;
    let visible = false;
    let raf = 0;
    let resumeTimer = 0;
    let previous = 0;
    let time = 0;
    let x = 0;
    let y = 0;
    let targetX = 0;
    let targetY = 0;

    function frame(now: number) {
      const delta = now - previous;
      if (delta >= 1000 / 32) {
        previous = now;
        time += Math.min(delta, 50) / 1000;
        x += (targetX - x) * 0.115;
        y += (targetY - y) * 0.115;
        renderer?.draw(time, x, y);
      }
      raf = requestAnimationFrame(frame);
    }

    function reset() {
      cancelAnimationFrame(raf);
      renderer?.dispose();
      renderer = null;
      output.hidden = true;
    }

    function canRender() {
      return visible && !disposed && !document.hidden && !motion.matches && !resumeTimer;
    }

    async function initialize() {
      loading = true;
      try {
        const [{ createRenderer }, scene] = await Promise.all([import("./renderer"), loadScene(variant)]);
        if (!canRender()) return;
        renderer = createRenderer(output, scene);
        if (!renderer) {
          failed = true;
          return;
        }
        output.hidden = false;
        renderer.resize();
        renderer.draw(time, x, y);
        sync();
      } catch {
        failed = true;
        if (!disposed) reset();
      } finally {
        loading = false;
      }
    }

    function resize() {
      if (visible && renderer?.resize()) renderer.draw(time, x, y);
    }

    function sync() {
      cancelAnimationFrame(raf);
      if (motion.matches) return reset();
      if (!canRender() || failed) return;
      if (!renderer) {
        if (!loading) void initialize();
        return;
      }
      resize();
      previous = performance.now();
      raf = requestAnimationFrame(frame);
    }

    function resume() {
      if (!resumeTimer) return;
      window.clearTimeout(resumeTimer);
      resumeTimer = 0;
      sync();
    }

    // Let the compositor move the last frame while the page scrolls.
    function onScroll() {
      if (!visible || motion.matches) return;
      if (!resumeTimer) cancelAnimationFrame(raf);
      window.clearTimeout(resumeTimer);
      resumeTimer = window.setTimeout(resume, SCROLL_END_FALLBACK_MS);
    }

    function move(event: PointerEvent) {
      if (event.pointerType !== "mouse" || !visible) return;
      targetX = event.clientX / innerWidth - 0.5;
      targetY = event.clientY / innerHeight - 0.5;
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      // Keep the poster during the initial scroll into the lower section.
      if (visible && variant === "frame" && !renderer) onScroll();
      else sync();
    });
    // A hidden canvas has no box, so observe its artwork container.
    observer.observe(output.parentElement!);
    const sizeObserver = new ResizeObserver(resize);
    sizeObserver.observe(output);

    output.addEventListener("webglcontextlost", reset);
    document.addEventListener("visibilitychange", sync);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("scrollend", resume);
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", move, { passive: true });
    motion.addEventListener("change", sync);
    return () => {
      disposed = true;
      observer.disconnect();
      sizeObserver.disconnect();
      cancelAnimationFrame(raf);
      window.clearTimeout(resumeTimer);
      renderer?.dispose();
      output.removeEventListener("webglcontextlost", reset);
      document.removeEventListener("visibilitychange", sync);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("scrollend", resume);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", move);
      motion.removeEventListener("change", sync);
    };
  }, [variant]);

  return canvas;
}
