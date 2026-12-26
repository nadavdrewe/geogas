"use client";

import { MessageCircle, ArrowUpRight } from "lucide-react";
export default function AssistantPanel() {
  return (
    <div id="assistant" className="gg-wrap gg-assistant">
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={() => window.dispatchEvent(new Event("geogas:assistant"))}
      >
        <MessageCircle aria-hidden /> Ask Geo about prices, services or cover{" "}
        <ArrowUpRight aria-hidden />
      </button>
    </div>
  );
}
