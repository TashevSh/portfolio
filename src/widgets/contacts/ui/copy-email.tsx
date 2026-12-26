"use client";

import { Check, Copy } from "lucide-react";
import { useRef, useState, useEffect } from "react";

export function CopyEmail({ email }: { email: string }) {
  const [status, setStatus] = useState("");
  const timer = useRef<number>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("Скопировано");
    } catch {
      setStatus("Скопируйте адрес вручную");
    }
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setStatus(""), 2300);
  }

  return (
    <button type="button" onClick={copy} aria-label="Скопировать почту" className="relative grid size-10 place-items-center rounded-full hover:bg-foreground/10">
      {status === "Скопировано" ? <Check size={20} /> : <Copy size={19} strokeWidth={1.6} />}
      <span role="status" className="absolute right-0 bottom-full rounded-md bg-card px-2 py-1 text-sm tracking-normal whitespace-nowrap empty:hidden">{status}</span>
    </button>
  );
}
