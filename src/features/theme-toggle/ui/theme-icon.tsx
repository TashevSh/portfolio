import { m } from "framer-motion";
import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";

// Matching Bézier segments let the upper-right arc fold into a crescent.
const sun = "M12 8 C9.79 8 8 9.79 8 12 C8 14.21 9.79 16 12 16 C14.21 16 16 14.21 16 12 C16 9.79 14.21 8 12 8 Z";
const moon = "M12 3 C7.03 3 3 7.03 3 12 C3 16.97 7.03 21 12 21 C16.97 21 21 16.97 21 12 C14.6 15.5 8.5 9.4 12 3 Z";
const rays = "M12 2v2 M12 20v2 M2 12h2 M20 12h2 M4.93 4.93l1.41 1.41 M17.66 17.66l1.41 1.41 M4.93 19.07l1.41-1.41 M17.66 6.34l1.41-1.41";

const motionQuery = "(prefers-reduced-motion: no-preference)";

function subscribeToMotion(update: () => void) {
  const media = matchMedia(motionQuery);
  media.addEventListener("change", update);
  return () => media.removeEventListener("change", update);
}

export function ThemeIcon() {
  const { resolvedTheme } = useTheme();
  const showSun = resolvedTheme === "dark";
  const animate = useSyncExternalStore(subscribeToMotion, () => matchMedia(motionQuery).matches, () => false);

  return (
    <svg
      aria-hidden
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {animate ? (
        <>
          <m.path
            initial={false}
            animate={{ d: showSun ? sun : moon }}
            transition={{ duration: 0.4, ease: [0.45, 0, 0.15, 1] }}
          />
          <m.path
            d={rays}
            initial={false}
            animate={{ opacity: showSun ? 1 : 0, rotate: showSun ? 0 : 45, scale: showSun ? 1 : 0.78 }}
            transition={{ duration: showSun ? 0.28 : 0.16, delay: showSun ? 0.14 : 0 }}
          />
        </>
      ) : (
        <>
          <path className="hidden dark:block" d={sun + " " + rays} />
          <path className="dark:hidden" d={moon} />
        </>
      )}
    </svg>
  );
}
