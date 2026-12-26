"use client";
import { signal } from "@/components/site/Signals";

import { usePathname } from "next/navigation";
import Image from "next/image";
import WhatsAppIcon from "@/components/common/WhatsAppIcon";
import { useEffect, useMemo, useRef, useState } from "react";
import { useSiteContent } from "@/components/providers/SiteContentProvider";

const WhatsAppWidget = () => {
  const { content } = useSiteContent();
  const pathname = usePathname();
  const [overlaps, setOverlaps] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [showTrigger, setShowTrigger] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (isOpen) closeRef.current?.focus();
  }, [isOpen]);

  // Keep the floating trigger clear of forms, reading controls and footer links.
  useEffect(() => {
    const sections = document.querySelectorAll(
      "#service-options, .gg-enquiry, .gg-assistant, .gg-foot, .detail-list, [data-comic]",
    );
    if (!sections.length) {
      setOverlaps(false);
      return;
    }
    const visible = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
      }
      setOverlaps(visible.size > 0);
    });
    sections.forEach(section => observer.observe(section));
    return () => observer.disconnect();
  }, [pathname]);

  const closePanel = () => {
    setIsOpen(false);
    triggerRef.current?.focus();
  };
  const whatsappUrl = useMemo(() => {
    const message = encodeURIComponent(content.global.whatsappMessage);
    return `https://wa.me/${content.global.whatsappPhone}?text=${message}`;
  }, [content.global.whatsappMessage, content.global.whatsappPhone]);

  useEffect(() => {
    const evaluateVisibility = () => {
      const isMobile = window.matchMedia("(max-width: 767px)").matches;
      if (!isMobile) {
        setShowTrigger(true);
        return;
      }

      setShowTrigger(window.scrollY > 520 || isOpen);
    };

    evaluateVisibility();
    window.addEventListener("scroll", evaluateVisibility, { passive: true });
    window.addEventListener("resize", evaluateVisibility);

    return () => {
      window.removeEventListener("scroll", evaluateVisibility);
      window.removeEventListener("resize", evaluateVisibility);
    };
  }, [isOpen]);

  const openWhatsApp = () => {
    signal("whatsapp_start");
    window.open(
      whatsappUrl,
      "geogas-whatsapp-chat",
      "popup=yes,width=420,height=720,noopener,noreferrer"
    );
  };

  return (
    <div data-overlap={overlaps || undefined} className={`whatsapp-widget${isOpen ? " is-open" : ""}`} onKeyDown={(event) => {
      if (event.key === "Escape" && isOpen) { event.stopPropagation(); closePanel(); }
    }}>
      {!showTrigger && !isOpen ? null : (
        <>
          {isOpen ? (
            <div id="whatsapp-widget-panel" className="whatsapp-widget__panel" role="region" aria-label="Contact the team on WhatsApp">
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
                  ref={closeRef}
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
            </div>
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
            <span className="whatsapp-widget__label">Chat to us</span>
          </button>
        </>
      )}
    </div>
  );
};

export default WhatsAppWidget;
