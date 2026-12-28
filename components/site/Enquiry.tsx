"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "@/components/site/SiteLink";
import { portrait } from "@/lib/brandAssets";
import { Mail, Phone, Zap, ArrowRight } from "lucide-react";
import WhatsAppIcon from "@/components/common/WhatsAppIcon";
import { useSiteContent } from "@/components/providers/SiteContentProvider";
import { buildSeoCompanyInfo } from "@/lib/seo/company";
import { isCover, isJob, jobs } from "./jobs";
import CalloutQuoteForm from "@/components/forms/CalloutQuoteForm";

export default function Enquiry({ home = false }: { home?: boolean }) {
  const [service, setService] = useState("");
  const cover = isCover(service);
  const art = isJob(service) ? jobs[service].art : "";
  const pricingLink = cover
    ? "/contracts#contract-plans"
    : art === "gas-check" || art === "boiler-service"
      ? "/pricing#servicing-prices"
      : service === "gas-engineer-london"
        ? "/gas-engineer-london#home-pricing"
        : art === "boiler-installation"
          ? "/pricing#installation-prices"
          : "/pricing#callout-rates";
  const { content } = useSiteContent();
  const company = buildSeoCompanyInfo(content);
  const form = content.home.contact.form;
  const Heading = home ? "h2" : "h1";
  return (
    <section
      className="gg-enquiry gg-section"
      id={home ? "home-contact" : undefined}
      aria-labelledby="gg-request-heading"
    >
      <div className="gg-wrap gg-pair">
        <div className="gg-enquiry-intro">
          <span className="gg-label">Get in touch</span>
          <Heading id="gg-request-heading">
            {cover
              ? "Ask about home cover"
              : service === "other"
                ? "Send an enquiry"
                : "Request an engineer"}
          </Heading>
          <p>
            {cover
              ? "Tell us which cover you’re interested in. We’ll get in touch to answer your questions."
              : service === "other"
                ? "Send your question and contact details so our team can get back to you."
                : "Tell us about the job. We’ll get in touch to discuss the cost and agree a time."}
          </p>
          <a className="gg-urgent" href={company.emergencyPhoneHref}>
            {home && (
              <Image
                className="gg-call-skyline"
                src="/geo/london-sunrise.webp"
                alt=""
                width={2060}
                height={763}
                loading="lazy"
              />
            )}
            <span className="gg-portrait">
              <Image
                alt=""
                width={540}
                height={540}
                src={portrait("matthew_normal")}
              />
            </span>
            <span>
              <span>
                <Zap aria-hidden="true" size={17} fill="currentColor" /> Urgent
                repair? Call 24/7
              </span>
              <strong>{company.emergencyPhoneDisplay}</strong>
            </span>
          </a>
        </div>
        <div className="gg-form">
          <CalloutQuoteForm
            namePlaceholder={form.fullNamePlaceholder}
            emailPlaceholder={form.emailPlaceholder}
            subjectPlaceholder={form.subjectPlaceholder}
            messagePlaceholder="Tell us what’s happening and when it started."
            submitLabel={
              cover || service === "other" ? "Send enquiry" : "Send request"
            }
            submitButtonClassName="gg-btn"
            source={home ? "home-contact-section" : "contact-page-form"}
            showFieldLabels
            servicePicker={{ value: service, onChange: setService }}
          />
        </div>
        <div className="gg-directory">
          <Link
            href={pricingLink}
            className="gg-price-help"
            target="_blank"
            rel="noopener"
          >
            <ArrowRight size={18} />
            {cover
              ? "Compare cover plans"
              : art === "gas-check" || art === "boiler-service"
                ? "Service and inspection prices"
                : service === "gas-engineer-london"
                  ? "Estimate a London gas repair"
                  : art === "boiler-installation"
                    ? "Installation prices"
                    : "Check call-out rates"}
            <small>New tab</small>
          </Link>
          {content.header.contactItems
            .filter(
              (i) =>
                i.href.startsWith("tel:") &&
                i.href !== company.emergencyPhoneHref,
            )
            .map((i) => (
              <a href={i.href} key={i.href}>
                <Phone size={18} />
                {i.label}
                <strong>{i.value}</strong>
              </a>
            ))}
          <a href={"mailto:" + company.email}>
            <Mail size={18} />
            {company.email}
          </a>
          <a href={company.whatsappHref}>
            <WhatsAppIcon />
            Message us on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
