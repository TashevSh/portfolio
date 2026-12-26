"use client";

import { MapPin } from "lucide-react";
import { useEffect, useState } from "react";

const formatter = new Intl.DateTimeFormat("ru-RU", {
  timeZone: "Asia/Tashkent", hour: "2-digit", minute: "2-digit",
});

export function Location({ label }: { label: string }) {
  const [clock, setClock] = useState("");
  useEffect(() => {
    const update = () => setClock(formatter.format(new Date()));
    update();
    const interval = setInterval(update, 10000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex items-center gap-2.5 text-sm tracking-[-0.015em] text-muted-foreground">
      <MapPin size={16} strokeWidth={1.65} aria-hidden />
      {label}
      <span aria-hidden className="mx-1 h-3.5 w-px bg-border" />
      <time className="tabular-nums">{clock}</time>
    </div>
  );
}
