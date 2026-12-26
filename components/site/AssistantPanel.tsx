"use client";

import { useEffect, useRef } from "react";
import { MessageCircle } from "lucide-react";
import GeoChatbotSection from "@/components/chatbot/GeoChatbotSection";

export default function AssistantPanel() {
  const panel = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    function reveal() {
      if (location.hash === "#assistant" && panel.current) {
        panel.current.open = true;
      }
    }
    reveal();
    window.addEventListener("hashchange", reveal);
    return () => window.removeEventListener("hashchange", reveal);
  }, []);
  return (
    <div id="assistant" className="gg-wrap gg-assistant">
      <details ref={panel}>
        <summary>
          <MessageCircle /> Ask our online assistant about prices, services or
          cover
        </summary>
        <GeoChatbotSection />
      </details>
    </div>
  );
}
