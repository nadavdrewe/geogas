"use client";

import Link from "@/components/site/SiteLink";
import Image from "next/image";
import {
  Check, ChevronRight, ExternalLink, FileCheck, House, Plus, Scale, X,
} from "lucide-react";
import { coverRequestPath } from "@/components/site/jobs";
import DisclosureList from "@/components/common/DisclosureList";
import { useSiteContent } from "@/components/providers/SiteContentProvider";

const ContractsContent = () => {
  const { content } = useSiteContent();
  const contractsContent = content.contractsPage;
  const globalContent = content.global;


  return (
    <section className="contracts__page section-padding">
      <div className="container">
        <nav className="contracts__page-jump" aria-label="On this page">
          <span>Explore contract cover</span>
          <div>
            <a href="#contract-benefits">Benefits</a>
            <a href="#contract-plans">Plans</a>
            <a href="#contract-exclusions">Exclusions</a>
            <a href="#contract-terms">Terms</a>
            <a href="#contract-faq">FAQs</a>
            <a href="#contract-brochure">Brochure</a>
          </div>
        </nav>

        <div className="contracts__page-plans-heading" id="contract-plans">
          <h2>Compare plans</h2>
          <p>Check what each plan covers before you choose.</p>
          <a className="gg-text" href="#contract-exclusions">
            Check limits and exclusions <span aria-hidden="true">↓</span>
          </a>
        </div>
        <div className="row contracts__page-plans-row">
          {contractsContent.packages.map((pkg) => (
            <div className="col-xl-6 mt-30" key={pkg.name}>
              <article className="contracts__page-package">
                <div className="contracts__page-package-head">
                  <div>
                    <h3>{pkg.name}</h3>
                    <p>{pkg.subtitle}</p>
                  </div>
                  <span>{pkg.monthlyFrom}</span>
                </div>
                <h4>What’s covered</h4>
                <ul>
                  {pkg.includes.map((item) => (
                    <li key={item}>
                      <i aria-hidden="true"><Check size="1em" strokeWidth={2.5} /></i>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                {pkg.extraCover ? (
                  <>
                    <h4>Extra cover</h4>
                    <ul>
                      {pkg.extraCover.map((item) => (
                        <li key={item}>
                          <i aria-hidden="true"><Plus size="1em" strokeWidth={2.5} /></i>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </>
                ) : null}
                <Link className="contracts__page-package-action" href={coverRequestPath(pkg.name)}>
                  Ask about {pkg.name}
                  <i aria-hidden="true"><ChevronRight size="1em" strokeWidth={2.5} /></i>
                </Link>
              </article>
            </div>
          ))}
        </div>

        <div className="row mt-60" id="contract-benefits">
          <div className="col-xl-12">
            <div className="contracts__page-benefits">
              <h3>{contractsContent.packageBenefitsTitle}</h3>
              <div className="contracts__page-benefits-grid">
                {contractsContent.packageBenefits.map((benefit) => (
                  <div className="contracts__page-benefits-item" key={benefit}>
                    <i aria-hidden="true"><Check size="1em" strokeWidth={2.5} /></i>
                    <span>{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="row mt-60">
          <div className="col-xl-6 lg-mb-30">
            <div className="contracts__page-block">
              <h3>{contractsContent.landlordTitle}</h3>
              <p>{contractsContent.landlordBody}</p>
              <ul>
                {contractsContent.landlordHighlights.map((item) => (
                  <li key={item}>
                    <i aria-hidden="true"><House size="1em" strokeWidth={2.5} /></i>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="contracts__page-note">{contractsContent.landlordNote}</p>
            </div>
          </div>
          <div className="col-xl-6">
            <div className="contracts__page-block">
              <h3>{contractsContent.atAGlanceTitle}</h3>
              <ul>
                {contractsContent.atAGlance.map((item) => (
                  <li key={item}>
                    <i aria-hidden="true"><Scale size="1em" strokeWidth={2.5} /></i>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="row mt-60" id="contract-exclusions">
          <div className="col-xl-7 lg-mb-30">
            <div className="contracts__page-block">
              <h3>{contractsContent.annualServiceChecksTitle}</h3>
              <ul>
                {contractsContent.annualServiceChecks.map((item) => (
                  <li key={item}>
                    <i aria-hidden="true"><Check size="1em" strokeWidth={2.5} /></i>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="contracts__page-note">
                {contractsContent.annualServiceChecksNote}
              </p>
            </div>
          </div>
          <div className="col-xl-5">
            <div className="contracts__page-block contracts__page-block--warning">
              <h3>{contractsContent.exclusionsTitle}</h3>
              <ul>
                {contractsContent.sharedExclusions.map((item) => (
                  <li key={item}>
                    <i aria-hidden="true"><X size="1em" strokeWidth={2.5} /></i>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="row mt-60" id="contract-terms">
          <div className="col-xl-12">
            <div className="contracts__page-terms">
              <h3>{contractsContent.termsHighlightsTitle}</h3>
              <div className="contracts__page-terms-grid">
                {contractsContent.termsHighlights.map((item) => (
                  <div key={item} className="contracts__page-terms-item">
                    <i aria-hidden="true"><FileCheck size="1em" strokeWidth={2.5} /></i>
                    <p>{item}</p>
                  </div>
                ))}
              </div>
              <div className="contracts__page-terms-cta">
                <p>{contractsContent.termsCtaText}</p>
                <div className="contracts__page-terms-cta-buttons">
                  <Link
                    className="button-1"
                    href={contractsContent.termsPrimaryAction.href}
                  >
                    {contractsContent.termsPrimaryAction.label}
                    <i aria-hidden="true"><ChevronRight size="1em" strokeWidth={2.5} /></i>
                  </Link>
                  <Link
                    className="button-2"
                    href={contractsContent.termsSecondaryAction.href}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {contractsContent.termsSecondaryAction.label}
                    <i aria-hidden="true"><ChevronRight size="1em" strokeWidth={2.5} /></i>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="row mt-60">
          <div className="col-xl-12">
            <div className="contracts__page-docs">
              <h3>{contractsContent.termsBreakdownTitle}</h3>
              <DisclosureList label="contract terms" items={contractsContent.termsSections.map((section) => ({
                  title: section.title,
                  content: (
                    <ul>
                      {section.points.map((point) => (
                        <li key={point}>
                          <i aria-hidden="true"><Check size="1em" strokeWidth={2.5} /></i>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  ),
                }))} />
            </div>
          </div>
        </div>

        <div className="row mt-40">
          <div className="col-xl-12">
            <div className="contracts__page-clauses">
              <h3>{contractsContent.termsClauseIndexTitle}</h3>
              <div className="contracts__page-clauses-grid">
                {contractsContent.termsClauseIndex.map((clause) => (
                  <article
                    key={clause.clause}
                    className="contracts__page-clauses-item"
                  >
                    <h4>
                      Clause {clause.clause}: {clause.title}
                    </h4>
                    <p>{clause.summary}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="row mt-60" id="contract-faq">
          <div className="col-xl-12">
            <div className="contracts__page-faq">
              <h3>{contractsContent.faqTitle}</h3>
              <DisclosureList label="contract questions" items={contractsContent.faq.map((faq) => ({
                title: faq.question,
                content: <p>{faq.answer}</p>,
              }))} />
            </div>
          </div>
        </div>

        <div className="row mt-60" id="contract-brochure">
          <div className="col-xl-12">
            <div className="contracts__page-brochure">
              <h3>{contractsContent.brochureTitle}</h3>
              <p>{contractsContent.brochureDescription}</p>
              <div className="contracts__page-brochure-grid">
                {contractsContent.brochurePreviews.map((preview) => (
                  <a
                    key={preview.src}
                    href={contractsContent.brochureLinkHref}
                    target="_blank"
                    rel="noreferrer"
                    className="contracts__page-brochure-item"
                  >
                    <div className="contracts__page-brochure-item-image">
                      <Image
                        src={preview.src}
                        alt=""
                        width={700}
                        height={990}
                      />
                    </div>
                    <span>{preview.title}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="row mt-40">
          <div className="col-xl-12">
            <div className="contracts__page-viewer">
              <h3>Full Brochure Viewer</h3>
              <p>
                View the complete brochure terms, coverage wording and artwork
                directly on-site.
              </p>
              <div className="contracts__page-viewer-frame">
                <iframe
                  src={globalContent.brochurePdfPath}
                  title={globalContent.brochureViewerTitle}
                  loading="lazy"
                />
              </div>
              <a
                className="contracts__page-viewer-link"
                href={contractsContent.brochureLinkHref}
                target="_blank"
                rel="noreferrer"
              >
                {contractsContent.brochureLinkLabel}
                <i aria-hidden="true"><ChevronRight size="1em" strokeWidth={2.5} /></i>
              </a>
            </div>
          </div>
        </div>

        <div className="row mt-40">
          <div className="col-xl-12">
            <div className="contracts__page-reputation">
              <h3>{contractsContent.reputationTitle}</h3>
              <p>{contractsContent.reputationDescription}</p>
              <div className="contracts__page-reputation-badges">
                {contractsContent.reputationBadges.map((source) => (
                  <span key={source}>{source}</span>
                ))}
              </div>
              <div className="contracts__page-reputation-grid">
                {globalContent.reviewPlatforms.map((platform) =>
                  platform.href ? (
                    <a
                      key={platform.name}
                      className="contracts__page-reputation-item"
                      href={platform.href}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <h4>{platform.name}</h4>
                      <p>{platform.note}</p>
                      <span>
                        {platform.ctaLabel || `Open ${platform.name}`}
                        <i aria-hidden="true"><ExternalLink size="1em" strokeWidth={2.5} /></i>
                      </span>
                    </a>
                  ) : (
                    <article
                      key={platform.name}
                      className="contracts__page-reputation-item"
                    >
                      <h4>{platform.name}</h4>
                      <p>{platform.note}</p>
                    </article>
                  )
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContractsContent;
