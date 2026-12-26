"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { defaults } from "./model";

const Context = createContext(defaults);
export const useContent = () => useContext(Context);

export function ContentProvider({ children }: { children: ReactNode }) {
  const [content, setContent] = useState(defaults);
  useEffect(() => {
    // The editor displays the actual page in an isolated, same-origin preview.
    if (window.parent !== window && new URLSearchParams(location.search).has("preview")) {
      function onChange(event: MessageEvent) {
        if (event.source !== window.parent || event.origin !== location.origin) return;
        if (event.data?.type === "portfolio:preview") setContent(event.data.content);
      }
      window.addEventListener("message", onChange);
      window.parent.postMessage({ type: "portfolio:ready" }, location.origin);
      return () => window.removeEventListener("message", onChange);
    }
    if (process.env.NODE_ENV === "development") return;
    let revision = 0;
    const controller = new AbortController();
    async function refresh() {
      if (document.hidden) return;
      try {
        const result = await fetch("/api/content", { signal: controller.signal, cache: "no-store" });
        if (result.status !== 200 || !result.headers.get("Content-Type")?.includes("application/json")) return;
        const data = await result.json();
        if (data.revision > revision && data.content) {
          revision = data.revision;
          setContent(data.content);
        }
      } catch {
        // Keep the static site usable if the network or content service is offline.
      }
    }
    void refresh();
    document.addEventListener("visibilitychange", refresh);
    return () => {
      controller.abort();
      document.removeEventListener("visibilitychange", refresh);
    };
  }, []);
  return <Context value={content}>{children}</Context>;
}
