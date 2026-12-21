import { useEffect } from "react";

export function useShine() {
  useEffect(() => {
    const motion = matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)");

    function start({ target, pointerType }: PointerEvent) {
      if (!(target instanceof HTMLElement) || !target.classList.contains("shine")) return;
      if (pointerType === "touch" || !motion.matches || target.hasAttribute("data-shining")) return;
      target.setAttribute("data-shining", "");
    }

    function finish({ target, animationName }: AnimationEvent) {
      if (animationName === "shine" && target instanceof HTMLElement) {
        target.removeAttribute("data-shining");
      }
    }

    // Capture non-bubbling pointerenter events, including images in dialog portals.
    document.addEventListener("pointerenter", start, true);
    document.addEventListener("animationend", finish);
    document.addEventListener("animationcancel", finish);
    return () => {
      document.removeEventListener("pointerenter", start, true);
      document.removeEventListener("animationend", finish);
      document.removeEventListener("animationcancel", finish);
    };
  }, []);
}
