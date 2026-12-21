import { useTheme } from "next-themes";
import { useEffect, useRef } from "react";
import { flushSync } from "react-dom";

type Theme = "light" | "dark";

type ActiveReveal = {
  theme: Theme;
  transition: ViewTransition;
  cleanup: () => void;
};

function prepareReveal(button: HTMLButtonElement) {
  const root = document.documentElement;
  const { left, top, width, height } = button.getBoundingClientRect();
  const x = left + width / 2;
  const y = top + height / 2;
  const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));

  root.style.setProperty("--theme-origin", `${x}px ${y}px`);
  root.style.setProperty("--theme-radius", `${radius}px`);
  root.dataset.themeReveal = "";

  // The snapshot may retarget a second pointer click to <html>.
  function handleSnapshotClick(event: MouseEvent) {
    if (event.target !== root) return;
    const bounds = button.getBoundingClientRect();
    const withinX = event.clientX >= bounds.left && event.clientX <= bounds.right;
    const withinY = event.clientY >= bounds.top && event.clientY <= bounds.bottom;
    if (withinX && withinY) button.click();
  }

  root.addEventListener("click", handleSnapshotClick);
  return () => {
    root.removeEventListener("click", handleSnapshotClick);
    delete root.dataset.themeReveal;
    root.style.removeProperty("--theme-origin");
    root.style.removeProperty("--theme-radius");
  };
}

export function useThemeReveal() {
  const { setTheme } = useTheme();
  const reveal = useRef<ActiveReveal | null>(null);

  useEffect(() => () => {
    reveal.current?.transition.skipTransition();
    reveal.current?.cleanup();
    reveal.current = null;
  }, []);

  return (button: HTMLButtonElement) => {
    const active = reveal.current;
    const isDark = active ? active.theme === "dark" : document.documentElement.classList.contains("dark");
    const nextTheme = isDark ? "light" : "dark";

    if (active) {
      active.theme = nextTheme;
      active.transition.skipTransition();
      setTheme(nextTheme);
      return;
    }

    // Avoid compositing two full-resolution snapshots on very large displays.
    const pixels = innerWidth * innerHeight * devicePixelRatio ** 2;
    if (pixels > 9_000_000 || !document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setTheme(nextTheme);
      return;
    }

    const cleanup = prepareReveal(button);
    const transition = document.startViewTransition(() => {
      const pending = reveal.current;
      if (pending?.transition === transition) {
        flushSync(() => setTheme(pending.theme));
      }
    });
    reveal.current = { theme: nextTheme, transition, cleanup };

    // Skipping a transition rejects ready even when the theme was applied.
    void transition.ready.catch(() => {});
    const finish = () => {
      if (reveal.current?.transition !== transition) return;
      cleanup();
      reveal.current = null;
    };
    void transition.finished.then(finish, finish);
  };
}
