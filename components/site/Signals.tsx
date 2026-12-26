"use client";

import { useEffect } from "react";

// Only emit a channel and action. No query strings, telephone numbers or form fields.
export function signal(
  action:
    | "supplier_lookup"
    | "call_tap"
    | "whatsapp_start"
    | "email_tap"
    | "enquiry_accepted"
    | "assistant_accepted",
) {
  window.dispatchEvent(
    new CustomEvent("geogas:action", { detail: { action } }),
  );
}

export default function Signals() {
  useEffect(() => {
    function observe(event: MouseEvent) {
      const link = event.target instanceof Element && event.target.closest("a");
      if (!link) return;
      if (link.hostname === "findmysupplier.energy") signal("supplier_lookup");
      if (link.protocol === "tel:" && link.pathname !== "0800111999")
        signal("call_tap");
      if (link.protocol === "mailto:") signal("email_tap");
      if (link.hostname === "wa.me") signal("whatsapp_start");
    }
    document.addEventListener("click", observe);
    return () => document.removeEventListener("click", observe);
  }, []);
  return null;
}
