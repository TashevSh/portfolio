import type { SimpleIcon } from "simple-icons";

export function BrandIcon({ icon, size = 22 }: { icon: SimpleIcon; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d={icon.path} />
    </svg>
  );
}
