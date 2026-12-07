"use client";

import { useEffect } from "react";

// Click events for analytics. Elements carry data-track="Event name" and
// optional data-track-<key>="value" attributes. We do not use Umami's own
// data-umami-event: on a link it holds the navigation until the analytics
// request has finished, so a slow tracker would delay the click. Here the
// event is sent alongside the click and the link works on its own.
export default function ClickTracker() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as Element | null)?.closest?.("[data-track]");
      if (!el) return;
      const data: Record<string, string> = {};
      for (const name of el.getAttributeNames()) {
        if (name.startsWith("data-track-")) data[name.slice(11)] = el.getAttribute(name) ?? "";
      }
      window.umami?.track(el.getAttribute("data-track") ?? "click", data);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);
  return null;
}
