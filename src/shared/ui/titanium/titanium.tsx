"use client";

import type { CSSProperties } from "react";
import { useTitanium, type Variant } from "./use-titanium";
import styles from "./titanium.module.css";

type TitaniumProps = {
  variant: Variant;
  className: string;
};

export function Titanium({ variant, className }: TitaniumProps) {
  const canvas = useTitanium(variant);
  const hero = variant === "loop";
  const base = hero ? "/images/titanium-poster" : "/images/titanium-frame";
  const optimized = process.env.NODE_ENV === "production";
  const poster = {
    "--original": `url("${base}.webp")`,
    "--large": `url("${base}.avif")`,
    "--small": `url("${base}-mobile.avif")`,
  } as CSSProperties;
  return (
    <>
      {hero && optimized && (
        <>
          <link rel="preload" as="image" type="image/avif" fetchPriority="high" media="(width <= 740px)" href={`${base}-mobile.avif`} />
          <link rel="preload" as="image" type="image/avif" fetchPriority="high" media="(width > 740px)" href={`${base}.avif`} />
        </>
      )}
      <div aria-hidden className={`${styles.art} ${className}`}>
        <canvas hidden ref={canvas} />
        <div className={styles.poster} data-optimized={optimized || undefined} style={poster} />
      </div>
      <div aria-hidden className={`${styles.fade} ${hero ? styles.bottom : styles.top}`} />
    </>
  );
}
