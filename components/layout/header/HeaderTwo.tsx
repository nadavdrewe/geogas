"use client";

import EmergencyNotice from "@/components/site/EmergencyNotice";
import { gasEmergency } from "@/lib/gasEmergency";
import { preload } from "react-dom";
import { useEffect, useRef, useState } from "react";
import WhatsAppWidget from "@/components/chatbot/WhatsAppWidget";
import Link from "@/components/site/SiteLink";
import { usePathname } from "next/navigation";
import {
  BookOpen,
  ArrowUpRight,
  ChevronDown,
  MapPin,
  Menu,
  Phone,
  Search,
  X,
} from "lucide-react";
import Brand from "@/components/site/Brand";
import { requestPath } from "@/components/site/jobs";
import { useSiteContent } from "@/components/providers/SiteContentProvider";
import { buildSeoCompanyInfo } from "@/lib/seo/company";
import usePanelFocus from "./usePanelFocus";

const serviceLinks = [
  ["/services", "All services"],
  ["/gas-engineer-london", "London gas repairs"],
  ["/boiler-repair", "Boiler repairs"],
  ["/emergency-boiler-repair", "Emergency boiler repairs"],
  ["/boiler-service", "Boiler servicing"],
  ["/boiler-installation", "New boilers"],
  ["/landlord-gas-safety-certificate", "Landlord checks"],
  ["/gas-safety-certificate", "Gas safety"],
  ["/services#plumbing", "Plumbing & drains"],
];
const navigation = [
  ["/pricing", "Pricing"],
  ["/contracts", "Home cover"],
  ["/about", "About us"],
  ["/guides", "Guides"],
  ["/comics", "Comics"],
  ["/contact", "Contact"],
];

export default function HeaderTwo({ job = "" }: { job?: string }) {
  for (const font of ["manrope", "anton"]) {
    preload("/geo/" + font + ".woff2", {
      as: "font",
      type: "font/woff2",
      crossOrigin: "anonymous",
    });
  }
  const { content } = useSiteContent();
  const company = buildSeoCompanyInfo(content);
  const pathname = usePathname();
  const visitHref = requestPath(job);
  const visitLabel =
    job === "contracts"
      ? "Ask about cover"
      : job === "gas-engineer-london" || job === "boiler-repair"
        ? "Request a repair"
        : "Request a visit";
  const [menu, setMenu] = useState(false);
  const [hazard, setHazard] = useState(false);
  const [search, setSearch] = useState(false);
  const menuRef = usePanelFocus(menu, setMenu);
  const searchRef = usePanelFocus(search, setSearch);
  const services = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    const dropdown = services.current;
    function outside(event: Event) {
      if (dropdown && !dropdown.contains(event.target as Node))
        dropdown.open = false;
    }
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape" && dropdown?.open) {
        dropdown.open = false;
        dropdown.querySelector("summary")?.focus();
      }
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
      document.removeEventListener("keydown", escape);
    };
  }, []);
  const links = (items: string[][]) =>
    items.map(([url, label]) => (
      <Link
        key={url}
        href={url}
        aria-current={
          pathname === url
            ? "page"
            : url === "/comics" && pathname.startsWith("/comics/")
              ? "location"
              : undefined
        }
        onClick={() => {
          setMenu(false);
          setSearch(false);
          if (services.current) services.current.open = false;
        }}
      >
        {url === "/comics" && <BookOpen size={16} aria-hidden />} {label}
      </Link>
    ));
  return (
    <>
      <a className="site-skip-link" href="#site-main-content">
        Skip to content
      </a>
      <header className="gg-header">
        <div className="gg-bar">
          <div className="gg-wrap">
            <Link href="/#home-team">
              <MapPin size={15} /> London &amp; Sussex
            </Link>
            <a
              className="gg-gas-help"
              href="tel:0800111999"
              aria-label="Smell gas? 0800 111 999. Call the National Gas Emergency Service from a safe place."
            >
              Smell gas? <strong>0800 111 999</strong>
            </a>
            <a href={company.emergencyPhoneHref}>
              <i /> 24/7 <span>emergency</span> call-outs{" "}
              <strong>{company.emergencyPhoneDisplay}</strong>
            </a>
          </div>
        </div>
        <div className="gg-wrap gg-head">
          <Brand />
          <nav aria-label="Main navigation">
            <details ref={services}>
              <summary>
                Services <ChevronDown size={16} />
              </summary>
              <div>{links(serviceLinks)}</div>
            </details>
            {links(navigation)}
          </nav>
          <div className="gg-tools">
            <button
              aria-label="Open site search"
              aria-expanded={search}
              onClick={() => setSearch(true)}
            >
              <Search size={21} />
            </button>
            <a className="gg-call" href={company.londonOfficePhoneHref}>
              <Phone size={18} />
              {company.londonOfficePhoneDisplay}
            </a>
            <button
              className="gg-menu"
              aria-label="Open navigation menu"
              aria-expanded={menu}
              onClick={() => setMenu(true)}
            >
              <Menu />
            </button>
          </div>
        </div>
        <div
          ref={menuRef}
          className="gg-overlay"
          hidden={!menu}
          role="dialog"
          aria-label="Site navigation"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setMenu(false);
          }}
        >
          <div className="gg-drawer">
            <button aria-label="Close menu" onClick={() => setMenu(false)}>
              <X />
            </button>
            <Link
              className="gg-mobile-visit"
              href={visitHref}
              onClick={() => setMenu(false)}
            >
              {visitLabel} <ArrowUpRight size={18} />
            </Link>
            <nav aria-label="Mobile navigation">
              {links([["/", "Home"], ...serviceLinks.slice(0, 2)])}
              <details>
                <summary>
                  Choose a service <ChevronDown size={18} />
                </summary>
                {links(serviceLinks.slice(2))}
              </details>
              {links([
                ...navigation,
                ["/help-and-advice", "Help & advice"],
                ["/competition", "Competition"],
              ])}
            </nav>
            <a href={company.londonOfficePhoneHref}>
              London · {company.londonOfficePhoneDisplay}
            </a>
            <a href={company.sussexOfficePhoneHref}>
              Sussex · {company.sussexOfficePhoneDisplay}
            </a>
            <a href={company.whatsappHref}>
              WhatsApp the team <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
        <div
          ref={searchRef}
          className="gg-overlay"
          hidden={!search}
          role="dialog"
          aria-label="Search Geo Gas"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSearch(false);
          }}
        >
          <div className="gg-search">
            <form action="/search" role="search">
              <label htmlFor="gg-query">Search Geo Gas</label>
              <input
                id="gg-query"
                onChange={(event) =>
                  setHazard(gasEmergency(event.currentTarget.value))
                }
                name="q"
                type="search"
                placeholder="Boiler repair"
                enterKeyHint="search"
                required
                maxLength={100}
              />
              <button type="submit" aria-label="Submit search">
                <Search />
              </button>
            </form>
            {hazard ? (
              <EmergencyNotice />
            ) : (
              <nav className="gg-search-shortcuts" aria-label="Quick links">
                {links([
                  ["/boiler-repair", "Boiler repairs"],
                  ["/pricing", "Prices"],
                  ["/comics", "Comics"],
                  ["/landlord-gas-safety-certificate", "Landlord checks"],
                  [visitHref, visitLabel],
                ])}
              </nav>
            )}
            <button
              aria-label="Close site search"
              onClick={() => setSearch(false)}
            >
              <X />
            </button>
          </div>
        </div>
      </header>
      <WhatsAppWidget />
      <div id="site-main-content" tabIndex={-1} />
    </>
  );
}
