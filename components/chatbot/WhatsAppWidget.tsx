"use client";
import { signal } from "@/components/site/Signals";

import { usePathname } from "next/navigation";

import { MessageCircleMore } from "lucide-react";
import Image from "next/image";
import WhatsAppIcon from "@/components/common/WhatsAppIcon";
import { useEffect, useMemo, useRef, useState } from "react";
import { useSiteContent } from "@/components/providers/SiteContentProvider";

const WhatsAppWidget = () => {
  const { content } = useSiteContent();
  const pathname = usePathname();

  const [isOpen, setIsOpen] = useState(false);

  const triggerRef = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (isOpen) panel.current?.showModal();
  }, [isOpen]);

  useEffect(() => {
    const hide = () => setIsOpen(false);
    window.addEventListener("geogas:assistant", hide);
    return () => window.removeEventListener("geogas:assistant", hide);
  }, []);
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  const closePanel = () => {
    panel.current?.close();
    setIsOpen(false);
    triggerRef.current?.focus();
  };
  const whatsappUrl = useMemo(() => {
    const message = encodeURIComponent(content.global.whatsappMessage);
    return `https://wa.me/${content.global.whatsappPhone}?text=${message}`;
  }, [content.global.whatsappMessage, content.global.whatsappPhone]);

  const openWhatsApp = () => {
    signal("whatsapp_start");
    window.open(
      whatsappUrl,
      "geogas-whatsapp-chat",
      "popup=yes,width=420,height=720,noopener,noreferrer",
    );
  };

  if (pathname.startsWith("/admin")) return null;
  return (
    <div
      className={`whatsapp-widget${isOpen ? " is-open" : ""}`}
      onKeyDown={(event) => {
        if (event.key === "Escape" && isOpen) {
          event.stopPropagation();
          closePanel();
        }
      }}
    >
      <button
        type="button"
        className="gg-assist-trigger"
        aria-haspopup="dialog"
        aria-label="Ask Geo, the Geo Gas AI assistant"
        onClick={() => window.dispatchEvent(new Event("geogas:assistant"))}
      >
        <MessageCircleMore aria-hidden size={24} /> Ask Geo
      </button>
      {isOpen ? (
        <dialog
          ref={panel}
          onClose={closePanel}
          id="whatsapp-widget-panel"
          className="whatsapp-widget__panel"

          aria-label="Contact the team on WhatsApp"
        >
          <div className="whatsapp-widget__panel-head">
            <div className="whatsapp-widget__panel-brand">
              <span className="whatsapp-widget__brand" aria-hidden="true">
                <Image
                  src="/img/geologowhite.png"
                  alt=""
                  width={277}
                  height={115}
                  sizes="108px"
                  priority={false}
                />
              </span>
              <small>Live team support on WhatsApp</small>
            </div>
            <button
              type="button"

              className="whatsapp-widget__close"
              onClick={closePanel}
              aria-label="Close WhatsApp widget"
            >
              <i className="fa-solid fa-xmark" aria-hidden="true"></i>
            </button>
          </div>
          <p className="whatsapp-widget__copy">
            Send us a quick message and we will pick it up as soon as possible.
          </p>
          <button
            type="button"
            className="whatsapp-widget__cta"
            onClick={openWhatsApp}
          >
            <WhatsAppIcon />
            Start WhatsApp Chat
          </button>
          <small className="whatsapp-widget__number">
            {content.global.emergencyPhoneDisplay}
          </small>
        </dialog>
      ) : null}

      <button
        type="button"
        ref={triggerRef}
        className="whatsapp-widget__trigger"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-controls="whatsapp-widget-panel"
        aria-label="Chat to us on WhatsApp"
      >
        <span className="whatsapp-widget__icon" aria-hidden="true">
          <WhatsAppIcon />
        </span>
        <span className="whatsapp-widget__label">WhatsApp</span>
      </button>
    </div>
  );
};

export default WhatsAppWidget;
