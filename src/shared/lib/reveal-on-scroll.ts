const threshold = 0.16;
let observer: IntersectionObserver | undefined;

export function revealOnScroll(node: HTMLElement | null) {
  if (!node || !window.IntersectionObserver || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  observer ??= new IntersectionObserver((entries, current) => {
    for (const { target, isIntersecting, boundingClientRect, intersectionRatio } of entries) {
      // Leave the initial viewport and restored scroll positions untouched.
      if (!isIntersecting && boundingClientRect.top > 0) {
        target.setAttribute("data-reveal", "pending");
        continue;
      }

      if (target.hasAttribute("data-reveal")) {
        if (intersectionRatio < threshold && boundingClientRect.top > 0) continue;
        if (boundingClientRect.top <= 0 || target.closest(":focus") || target.matches(":focus-within")) {
          target.removeAttribute("data-reveal");
        } else {
          target.setAttribute("data-reveal", "shown");
        }
      }
      current.unobserve(target);
    }
  }, { threshold: [0, threshold] });

  observer.observe(node);
  return () => {
    observer?.unobserve(node);
    node.removeAttribute("data-reveal");
  };
}
