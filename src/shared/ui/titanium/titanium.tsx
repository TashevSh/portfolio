"use client";

import Image from "next/image";
import { useTitanium, type Variant } from "./use-titanium";
import styles from "./titanium.module.css";

type TitaniumProps = {
  variant: Variant;
  className: string;
};

export function Titanium({ variant, className }: TitaniumProps) {
  const canvas = useTitanium(variant);
  const hero = variant === "loop";
  return (
    <>
      <div aria-hidden className={`${styles.art} ${className}`}>
        <canvas hidden ref={canvas} />
        <Image
          src={hero ? "/images/titanium-poster.webp" : "/images/titanium-frame.webp"}
          alt=""
          fill
          loading={hero ? "eager" : "lazy"}
          fetchPriority={hero ? "high" : "low"}
          unoptimized
        />
      </div>
      <div aria-hidden className={`${styles.fade} ${hero ? styles.bottom : styles.top}`} />
    </>
  );
}
