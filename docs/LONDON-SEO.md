# London search audit and release checklist

26 December 2026 · Public site compared with the local release preview. Changes await release review. No ranking change has been measured.

## What should rank

A London resident asking who supplies their gas usually needs a bill, meter or account lookup. [Cadent explains how to find the supplier](https://cadentgas.com/help-and-advice/who-is-my-gas-supplier) and [Ofgem covers switching](https://www.ofgem.gov.uk/your-energy-supply/how-manage-your-energy-supply/switch-your-home-energy-supplier). Geo Gas advertises [engineering services](https://www.checkatrade.com/trades/geogasserviceslondon). The supplier guide answers that question directly and lets a customer with a broken boiler reach a local engineer. Do not advertise energy tariffs without a verified retail offering.

| Customer search | Preferred page | Useful outcome |
| --- | --- | --- |
| gas supplier in London, who supplies my gas, find my MPRN | /gas-supplier-london | Open the [national lookup](https://findmysupplier.energy/) or find the right contact |
| gas engineer London, Gas Safe engineer London | /gas-engineer-london | Check a price and availability, then request a visit |
| which gas engineer visit do I need | /gas-engineer | Distinguish repair, servicing and a landlord check |
| boiler repair London, emergency boiler repair | /boiler-repair or /emergency-boiler-repair | Call about a fault or request a repair |
| landlord gas safety certificate Camden | /landlord-gas-safety-certificate-camden | Arrange a local inspection |
| Geo Gas Services London and Sussex | / | Choose a service or contact the right team |

## What changed

| Check | Public site | Preview |
| --- | --- | --- |
| [Sitemap](https://www.geogasservices.uk/sitemap.xml) | 51 URLs, all returned 200 | All 51 retained plus two London pages, the comics shelf and six issues |
| [Homepage](https://www.geogasservices.uk/) | Title ends in “Home” and the main heading promotes a competition | Leads with gas engineers in London and Sussex |
| Two London URLs | Both returned 404 | Both linked directly from home. Five pages link to the supplier guide |
| Descriptions | 12 repeated “and Sussex” | Cleaned when pages render. Distinct titles, descriptions, one main heading and matching canonical URL on all 60 |
| Local coverage | 15 borough service pages | London links to all 15. Each links back to London and related work in its borough |
| Prices | Separate rate page | Four planned visit rates match the maintained price list |
| Discovery | No direct London destination | All 60 pages reachable in two links or fewer from home using ordinary HTML links |

The preview uses a local copy of site content. The release test with published content also identified 12 link titles and 18 related links with the same repeated region. The rendering fix covers all three fields. The correction leaves stored records untouched. Repeat the checks against published content after release. The [page comparison](LONDON-SEO-PAGES.md) records the live and proposed titles.

## Before release

1. **Owner** — Grant the reporting account Restricted access to the existing [Search Console property](https://search.google.com/search-console?resource_id=https%3A%2F%2Fwww.geogasservices.uk%2F) or the domain property. The signed-in account had no access. If no owner has verified it, complete [ownership verification](https://support.google.com/webmasters/answer/9008080) first. [Google permissions](https://support.google.com/webmasters/answer/7687615)
2. **Search lead** — Export the last 28 complete days of UK Web performance by page and query. Save impressions, clicks, click-through rate and average position. Record the exact phrase “gas supplier in London” separately, then group variants below. Save any available prior-year comparison to account for winter demand. A missing query row means insufficient reported data to establish its position.
3. **Office** — Confirm service areas, ordinary office hours, emergency availability, prices and public contact details. Check the existing Google Business Profile against the website and verified trade profiles. Use the real trading name, the most specific accurate engineering category and areas actually served. Hide a private address if customers cannot visit. Avoid duplicate borough profiles. [Google local guidance](https://support.google.com/business/answer/7091?hl=en-GB) · [Service areas](https://support.google.com/business/answer/9157481?hl=en-GB)
4. **Release lead** — Follow the [release review](FULL-SITE-PLAN.md). Repeat the build and checks with current content. Confirm redirects, safety numbers, forms, contact routing and a recovery plan before release.

## After release

- **Day 1** — Check both new URLs return 200 on the public domain. Verify the sitemap, robots rules, canonical URLs, London prices and the public descriptions. Have the property owner check Security Issues and Manual Actions, submit the sitemap and inspect the home, supplier, London, repair and Camden landlord pages. Check Google's selected canonical after indexing. [Search Console guide](https://developers.google.com/search/docs/monitor-debug/search-console-start)
- **First week** — Check the existing Business Profile website link and booking link on mobile. Use the live London page for a London-specific listing once verified. Record profile calls separately. Invite customers equally to give honest reviews without incentives. [Review guidance](https://support.google.com/business/answer/3474122?hl=en-GB)
- **First month** — Get permission for one genuine job example each in Camden, Hackney and Islington. Ask the engineer for the symptom, diagnosis, work completed, price basis and outcome. Add each to the relevant existing service page. Leave out customer details, exact addresses and identifying photos.
- **Days 28 and 56** — Compare complete 28-day windows with the baseline. If the wrong URL attracts a search, inspect the page and its internal links first. If impressions rise and clicks lag, review the displayed title and description. If enquiries rise without bookings, check coverage, pricing expectations and call handling. Keep Sussex bookings in view.

| Search Console filter | Measure separately |
| --- | --- |
| Query matches regex `(?i)(gas suppl(ier|iers|y)|who supplies my gas|find my supplier|mprn)` | Inspect the London subset and the guide's own page report. Record lookup clicks separately from jobs. |
| Query matches regex `(?i)(gas engineer|gas safe|boiler repair|boiler servic|cp12|gas safety certificate)` | In the export keep London, Camden, Hackney or Islington terms. Exclude Geo Gas brand variants. Compare visits requested, qualified London enquiries and confirmed jobs by landing page where recorded. |

The preview emits a local `supplier_lookup` action. No new analytics service was connected. A lookup, a phone tap or a WhatsApp click alone does not establish an enquiry. Count a job lead once when the office confirms serviceable postcode, job type and intent to book. Keep customer details out of analytics. Search Console reports aggregated search activity and cannot identify an individual booking.
