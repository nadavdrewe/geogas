"use client";

import { useEffect } from "react";

// Client navigation can scroll to a fragment without revealing a closed profile.
export default function ProfileAnchor() {
  useEffect(() => {
    function reveal() {
      if (!location.hash.startsWith("#hero-")) return;
      const profile = document
        .getElementById(location.hash.slice(1))
        ?.closest("details");
      if (!profile) return;
      profile.open = true;
      profile.scrollIntoView({ block: "center" });
      profile.querySelector("summary")?.focus({ preventScroll: true });
    }
    reveal();
    window.addEventListener("hashchange", reveal);
    return () => window.removeEventListener("hashchange", reveal);
  }, []);
  return null;
}
