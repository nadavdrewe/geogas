# Geo Gas Services • London website and search plan

24 December 2026 • baseline 3ddb292 • scope covers the public website, enquiry journey and London acquisition.

See the [latest London SEO audit and release checklist](LONDON-SEO.md) for the current 60-page preview.

Use the [full website improvement plan](FULL-SITE-PLAN.md) and [52-page checklist](SITE-PAGE-REGISTER.md) for the next release. This document records the initial London work and local verification.

## What success means

Preserve the [Everyday Heroes identity](FULL-SITE-PLAN.md#keep-the-everyday-heroes-identity) across the homepage and London page. Grow qualified London enquiries for paid engineering work. Count a qualified enquiry once when the team confirms the job type, serviceable postcode and intent to book. Measure confirmed visits and completed jobs separately. Keep Sussex visible. Preserve the telephone, WhatsApp, email, secure forms, assistant, newsletter, campaign and existing service URLs.

## Findings and priorities

| Priority | Evidence and decision | Acceptance check |
| --- | --- | --- |
| P0 · access | HTTPS failed because the renewed certificate on disk had not reached Nginx. Keep daily issuance and independently compare the served certificate every hour. | All six hostnames trusted, the canonical homepage responds 200, five aliases redirect and the ACME challenge is readable. |
| P0 · first visit | The live title ends in “Home” and the main heading advertises a competition. A heating customer has to look past campaign and chat panels to find the work. | Put London, service choices, urgent help and a visit request in the first screen. Keep the campaign on its own route and linked from home. |
| P1 · buying decisions | The existing [price list](https://www.geogasservices.uk/pricing) includes time bands, VAT labels and minimum time. [Other London engineers](https://www.aspect.co.uk/locations/london/gas-engineers-london/) explain charges up front. | Use the same maintained rates for the homepage, London page and pricing. Preserve exclusions and place them near cover choices. Pass the selected service into the editable enquiry field. |
| P1 · organic search | 51 sitemap URLs include 15 local pages around Camden, Hackney and Islington, but there is no London-wide destination. All pages receive an artificial new modification date at build. | Add one useful London hub, link it from services, boroughs and navigation, remove false dates and exclude noindex pages. Keep all existing indexable routes with distinct titles, canonical URLs and one H1. |
| P1 · trust and accessibility | Repeated banners, motion scripts, large PNGs, duplicated contacts and template wording add friction. | Use one responsive header and footer, local type, the illustrated Everyday Heroes crew, the red and gold van design, review profile links, keyboard controls, meaningful labels and a separate national gas emergency link. Check mobile layouts and reduced motion. |

## Search intent and site map

People searching for a gas supplier in London may need help identifying the company that handles their account. Geo Gas describes engineering work on its [trade profile](https://www.checkatrade.com/trades/geogasserviceslondon). The London engineering page links to a dedicated supplier guide. The guide uses [Find My Supplier](https://findmysupplier.energy/) for supplier identification. Confirm any energy retail offering before promoting it. Direct suspected gas leaks to the [national emergency service](https://cadentgas.com/contactus).

| Search or task | Landing page | Next action |
| --- | --- | --- |
| Geo Gas Services, heating and plumbing in London and Sussex | / | Choose a job, call or compare prices |
| gas engineer London, Gas Safe engineer near me | /gas-engineer-london | Check areas and rates, contact London |
| gas supplier London, who supplies my gas | /gas-supplier-london | Find the company that handles the meter account. Count these visits separately from engineering enquiries. |
| boiler repair London, no hot water, urgent breakdown | /boiler-repair and /emergency-boiler-repair | Choose a normal or urgent repair |
| annual boiler service, replacement boiler | /boiler-service and /boiler-installation | View charges and request an appointment or survey |
| landlord gas safety certificate London, CP12 | /landlord-gas-safety-certificate | Give appliance count, access and timing |
| gas engineer + borough | existing Camden, Islington and Hackney pages | Confirm local availability, check related services |
| boiler cover, hourly cost | /contracts and /pricing | Compare terms or request a quote |

## Release sequence

1. **Engineering** · Work from the clean production revision. Repair certificate activation independently. Update flagged dependencies, run the full build and audit. Keep the website behind the current private listener and retain all API protections.
2. **Design and content** · Rebuild the first screen and shared navigation. Group services by the job, make pricing and contact easy to reach, and give the campaign and team their own space. Check the same journey on the London hub and service templates. Use existing evidence and avoid invented ratings, offices, availability or review counts.
3. **QA** · Verify every sitemap URL, links, forms, metadata, JSON-LD, HTTPS, mobile and desktop navigation, and booking failure states. Test email handoff locally with an isolated receiver. Review the visual preview and the production diff before release. Confirm prices with the owner, especially the unlisted plumbing hour from 6 to 7 am, and check current registration details.
4. **Release** · Run npm run verify and the staged secret and incident-indicator audit on the exact release. Confirm ignores. Deploy the reviewed main branch with the existing rollback procedure. Retain environment and content data. Check the owner and binding, public homepage, London page, contact, pricing, campaign, sitemap and protected admin response. Revert to the previous verified build for a failed smoke test. Obtain permission for a real booking test and confirm inbox receipt.
5. **Indexing** · In Search Console inspect the canonical domain and Security Issues, Manual Actions and Pages reports after the TLS incident. Submit /sitemap.xml and inspect the home, London, boiler and CP12 pages for crawl access and selected canonical. Check mobile field data and use PageSpeed Insights as a diagnostic. Aim for 75th percentile LCP ≤2.5 s, INP ≤200 ms and CLS ≤0.1.

## Google growth after release

- **Week 1 · owner and marketing** — Verify the existing [Google Business Profile](https://support.google.com/business/answer/7091/?hl=en). Match the real trading name, phone, service categories, work hours, service areas, booking URL and emergency availability with the site. Use accurate engineering categories. Hide a non-customer-facing address. Tag the website link with utm_source=google&utm_medium=organic&utm_campaign=gbp_london. Check Checkatrade and other genuine directory profiles. Upload consented team and job photos.
- **Weeks 2–4 · office and engineers** — Request an honest review from every eligible customer after a job. Use the profile’s own review link, offer no incentives, and reply without revealing property details. Gather consent for three London job examples. Record the actual fault, borough, work completed, cost basis and outcome. Add these to existing pages and link to the appropriate service. Check contact details and service links from genuine accreditations and local partners.
- **Days 30–60 · content lead** — Inspect queries and page overlap. Improve the page with impressions and weak click-through first. Review the two boiler pressure pages for overlap before merging anything. Publish additional borough pages only with confirmed coverage, distinct customer questions and original job evidence. Retain technical review for safety content.
- **Days 60–90 · owner** — Compare completed jobs and lead quality by service, device and channel. Grow the best-performing service cluster. Revisit paid search only with an agreed cost per booked job and exclusions for switching, energy bills, meter readings and tariffs.

## Scorecard

Export the previous 28 days and the same period last year where available. Mark the certificate outage separately. Use the first 28 healthy days as the clean baseline. No private Google account metrics were available for this plan.

| Weekly source | Measure | Decision |
| --- | --- | --- |
| Search Console, UK, non-brand | Clicks, impressions, CTR and average position by London query group and landing page | Review titles on high-impression pages and investigate falling indexed counts |
| Business Profile performance | Calls, website clicks and tagged visits | Review service areas, photos and booking link when interactions fall |
| Site and booking log | Call taps, WhatsApp starts, accepted requests, qualified London enquiries and bookings | Report booked / qualified and qualified / relevant sessions. Treat taps as intent only. Use aggregate counts without personal data. |
| Operations | Certificate expiry and task errors, 4xx/5xx, conversion errors and mobile experience | Investigate immediately on lost trust, failing booking flow or noindex regression |

Proposed 90-day targets against the healthy baseline are 20% more non-brand London clicks and 15% more qualified London requests with no fall in booking rate. These are planning targets, not ranking promises. Review after establishing volumes. Use consent-aware measurement and never record form values, chat content or contact details in analytics.

## Verification and handover · 24 December 2026

The certificate repair is live. The website changes are on the local branch `codex/london-site-overhaul` based on `3ddb292`. The complete development checkout is separate from the incident workspace. Production still serves the previous site.

- A clean install with Node 20.20.2 and npm 10.9.11 passed `npm run verify`. Lint, type checks, dependency audit and production build passed. The audit reported zero known vulnerabilities at test time. The development checkout also passed verification.
- The build checked 64 generated documents, 221 contents links, 42 FAQ sections, 52 sitemap entries and 175 structured data blocks. The browser check retained all 51 public sitemap addresses and added the London page. All 55 tested destinations, including search, the competition and the expected 404, returned the expected status at 360 and 1440 pixels, with no horizontal overflow or broken internal links among 353 distinct paths and fragments.
- Automated access checks reported no violations in 23 Chrome page and menu states for the selected WCAG 2.0 and 2.1 A and AA rules. This is a sample. A real device and screen reader review is still useful.
- Verified keyboard focus and Escape, mobile search, the London and borough links, prefilled service fields, editing, a rejected security answer and successful retry to a local receiver. Verified the assistant, FAQ, newsletter panel, six video links and WhatsApp destination. Email composition used an in-memory transport. No customer messages were sent, and this test gives no evidence of live Gmail receipt.
- The website emits local browser events named `geogas:action` with only an action value. Supported actions are `call_tap`, `whatsapp_start`, `email_tap`, `enquiry_accepted` and `assistant_accepted`. Connect to an approved consent-aware reporting destination before expecting counts. Do not transmit URLs, form fields or chat messages.
- The search and launch plan assumes Geo Gas sells engineering services. The Google Business Profile and Search Console steps require account access after publication. Resolve the 6–7 am plumbing price with the owner. The page asks customers to confirm that hour directly. Review the live content database and registration details before release. The isolated build uses the repository seed content. No external accounts, live content records or email settings were changed.


## Everyday Heroes preview review · 24 December 2026

The revised local preview uses the actual van designs as references. The [original character rule](FULL-SITE-PLAN.md#keep-the-everyday-heroes-identity) applies to all artwork on the site. The review of the original files below supersedes earlier illustration proposals. The contact details in the site header come from the site records and the national safety route, independently of the words printed on the artwork.

The updated build passed lint, type checking, dependency audit, production build and the 52-page sitemap check. Browser review covered 55 destinations at 360 and 1440 pixels and 354 internal links with no broken links or overflow detected. The homepage and London page passed 36 combined layout checks from 320 to 2250 pixels. A sample of 25 automated accessibility checks reported no violations against the selected WCAG 2.0 and 2.1 A and AA rules. The mobile comic, profiles, search and form retry worked locally. The test receiver was disconnected after testing. Production and external email were untouched. Real-device testing, review of the final framing and the remaining release checks in the full plan still apply.

## Service selection and booking review · 24 December 2026

Six illustrated service links appear on the homepage and all nine appear on the services page. Each link pairs an existing portrait with a separate trade icon. Service links take visitors to the relevant guide, plan comparison or a preselected form. Requests for GEO Starter and GEO Complete now carry the chosen plan name. The optional service picker also accepts a custom enquiry. Changing the selection keeps the visitor’s contact details and message. The heading, illustration and writing prompt reflect the selection.

The build checks now cover the illustrations, available form choices and plan links. Browser checks covered 55 destinations, 354 internal links and 50 service and contact layouts across 25 widths from 320 to 2250 pixels. The service links and form controls met the 44-pixel height check. Automated accessibility checks found no violations for the selected WCAG 2.0 and 2.1 A and AA rules in 12 views across the homepage, services, contact and cover pages. These checks used Chrome and simulated screen sizes. Physical phone and screen reader review remain useful before release.

The local test receiver accepted five test enquiries covering both named plans, a custom subject, drainage and a boiler repair after a failed security check and retry. The receiver is disconnected from the review preview. These checks exclude live email delivery. The public site, server settings and customer records remain unchanged.

## Original character artwork · 24 December 2026

The homepage and London page use the original six drawings in sign-proof order. The two van references each have a different five-person lineup and appear separately on the team page. The service cards, visit form and team profiles reuse original site portraits. All character faces, poses, outfits and logos come from the supplied files.

The artwork list in `scripts/crew-artwork.json` pins the supplied portraits, van references, comic panels and corresponding web copies. Keep these files fixed. A mismatch during `npm run verify` needs visual review. Use `node scripts/crew-assets.js --check` to repeat the pixel comparison of the ten web portraits against web copies made from the original drawings.

All 14 source files matched the originals in the repository. The 15 character, comic and van images served by the local preview matched the verified files. In Chrome, checks at 25 widths from 320 to 2250 pixels confirmed that all six faces and the raised fist remained visible on both banners. Seven team layouts kept portraits in proportion. The service and booking checks, 55 destinations and 354 internal links passed. The preview runs locally with the test receiver disconnected.

## London skyline and booking review · 24 December 2026

The London skyline and sunburst are a separate background in `public/geo/london-sunrise.webp`. The six original characters appear over it on the homepage and London page. Keep the lettering and controls separate from the illustration so that they can move above the team on phones. The inner pages reuse the verified portraits.

Visitors can check a call-out rate by trade, then open an enquiry with the matching service selected. The rate finder uses the same published figures as the pricing page. The office still needs to confirm the plumbing rate from 6 to 7 am. The selector shows “Check with us” for that hour. The London page also helps visitors find their borough or get help with a supplier enquiry.

The local preview passed checks of 55 destinations on desktop and mobile, 358 internal links, 50 six-person banner layouts and 225 inner-page portrait layouts. The 14 original files and 15 served artwork files matched the verified copies. Automated accessibility checks on 18 views found no violations under the selected rules. Checks covered the price selector, booking details, FAQ filter, search, keyboard navigation and form retries. Test enquiries went to a local receiver, which is now disconnected. The live site is unchanged.

## Everyday Heroes comic collection · 25 December 2026

The homepage and About page link to six four-panel stories at [the comic library](/comics). Change the story text and select original poses in `lib/comics.ts`. Each issue has a stable URL, a cover, a full-page strip, an enlarged view with zoom, a transcript and a single-page print layout. Every new backdrop in `public/geo/comics` contains only the setting. Keep speech and characters separate so the original faces stay intact and the dialogue can scale with the screen.

Both previously published strips remain under “The original comic strips” on About and in the collection. The six stories use the distinct themes from the public strips and the unused sketches. The archive excludes duplicate drafts and promotional variants. Issue 06 links to [SGN’s emergency guidance](https://www.sgn.co.uk/smellgas). Keep the national emergency number separate from business enquiries.

The build checks the 24 scene files, panel order, all six covers, original artwork and the two homepage and About links. Browser checks covered layouts from 320 to 1920 pixels, opening each story, swiping, keyboard focus, zoom, transcripts, archive access and the printed output. These are local browser checks. No changes went to production.
