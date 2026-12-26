# Geo Gas Services | Website improvement plan

24 December 2026 · [52-page work list](SITE-PAGE-REGISTER.md) · [Build evidence and London plan](LONDON-OVERHAUL.md)

Make it easy to book the right engineer, explain the cost before a customer commits and turn more London searches into completed jobs. Keep Sussex just as easy to reach.

## Keep the Everyday Heroes identity

The owner confirmed that [van1](../public/cartoons/van1.jpeg) and [van2](../public/cartoons/van2.jpeg) show the real vans. Keep both images intact. They show different five-person lineups. The six-person web banner follows the order in the sign proof and uses the original [site portraits](../public/cartoons/). A customer who has seen the van should recognise Geo Gas immediately, even when the competition is closed.

- **Original characters only** · Preserve faces, hair, clothing, logos, colours, proportions, poses and expressions. Reuse the supplied drawings and comic. Never redraw, generate, mirror, recolour or mix characters. Only crop, resize proportionately, remove white paper around the drawings and position the originals on the page. Keep all six faces and the raised fist clear.
- **Home and London** · Put the illustrated crew, red wrap, gold rays and diamond logo on the first screen. Keep “Gas engineers” and the service area in the heading as real text. Keep the visit and call buttons visible on phones.
- **Services and guides** · Use ink outlines, gold tools and brief display headings. Use the existing illustrations where they explain the work. Retain approved job photographs alongside real case studies.
- **The team** · Keep the original character portraits, roles and job examples. Make the comic easy to open and readable on a phone. Label stories and competitions separately from service information.
- **Prices, booking and safety** · Use plain, high-contrast text and explicit labels. Take contact details from verified site records. Never copy numbers or addresses from artwork. Keep the national gas emergency route distinct from paid call-outs.
- **Before release** · Run `npm run verify` to check the artwork files and `node scripts/crew-assets.js --check` to compare the ten web portraits with the originals. Compare 320, 390, 768 and 1440 pixel screens, zoom and keyboard access. Pass when no face, heading, fee, warning or control is obscured. Keep image alternatives, small-screen assets and reduced-motion support.

## Recommended order

1. **Keep renewal under watch.** The repair is live. All six addresses passed. Confirm that the next automatic renewal advances the public expiry date and test a separate alert.
2. **Resolve the six critical pages.** Start with prices, cover, FAQs, servicing, emergency repair and contact. Fix shared safety, privacy and enquiry handling alongside them.
3. **Release in stages.** Finish 17 more pages for the first release. Improve the other 29 using search and job data over 90 days. The current redesign remains a local preview.

## What changes, and when

The certificate fix is in production. The website redesign is ready for review. The proposed four-week schedule starts once the office, an engineer and the website team can review the work together.

| When or focus | Responsible or scope | Work and acceptance criteria |
| --- | --- | --- |
| Now | Operations | **Verify the next renewal.** Daily renewal and hourly activation both passed. All six public names match the installed certificate, expiring 7 February 2027 at 10:06 UTC. After 3 January, check for issuance and a later expiry on every name. Escalate missed runs, trust failures or mismatches lasting over 75 minutes. |
| Week 1 | Owner + office | **Agree the offer and the handover.** Approve a single price sheet, contract summary, service area list, opening hours and safety wording. Name the person who picks up each enquiry. Start measuring current demand and booking outcomes now. |
| Week 2 | Web team | **Fix the request journey.** Make form and assistant requests traceable. Add privacy notices, test recovery from failures and route existing members separately. Review the six priority pages with approved content before reusing their wording. |
| Week 3 | Design + editor | **Finish the first release.** Apply the mobile layouts to the 17 remaining first-release pages. Review every template, the London page, crew illustrations, approved job photos and current content. Preserve the other 29 URLs and fix any safety, price or contact issue on them now. |
| Week 4 | Owner + web team | **Rehearse and release.** Compare with the current live content, prove rollback and test the main journeys with the office. Release only after the checks under “Prove the site is ready”. Follow qualified requests and completed work for the next 90 days. |

**One operational gap remains.** Windows records failures locally. A separate alert is still unconfirmed. Assign a recipient, simulate an expiry warning and verify receipt. Hold release if the live checks fail. The next normal renewal is a follow-up check, so planning can proceed now.


## Design around the job

The van crew introduces the engineering services and areas on the first screen. Keep the Everyday Heroes identity visible all year. The competition has its own page and dates. Each service should make the next step clear.

| When or focus | Responsible or scope | Work and acceptance criteria |
| --- | --- | --- |
| Urgent | Home + repair | **A household has no hot water.** Place a visible “Smell gas?” route above commercial contact options on mobile, urgent pages and chat. Point suspected gas escapes to the National Gas Emergency Service on 0800 111 999. For breakdowns show the local number, current rate and how the office confirms availability. |
| Planned | Service + install | **Someone wants a service or a new boiler.** Compare servicing, repair and replacement in three short descriptions. Show what the service includes and when the engineer issues a record. For a replacement, explain the survey, controls, removal and written quote. Let visitors request either visit directly. |
| Landlord | CP12 + contact | **An agent needs a gas safety record.** Explain the check and record in ordinary language. Ask only for useful booking details such as the number of appliances, due date and preferred access arrangements. Explain who receives the record and how follow-up work is agreed. |
| Member | Cover + help | **An existing customer needs support.** Put “I already have cover” beside the comparison. Take members to the correct help route. Let a new customer compare a one-off visit with each plan and carry their choice into the enquiry. Always allow a correction. |
| Other trades | Service list | **A visitor needs plumbing, drains or building work.** Give each trade a short scope, relevant rate or quoting method, exclusions and examples before asking for details. Keep London and Sussex routing explicit. Use enquiry volumes to decide which trade deserves a longer page. |

**Check the wording with real people.** Ask five people to perform these tasks on a phone. Aim for at least four to find the right contact and understand the next step unaided. Everyone must find emergency help. Use “Request a visit” whenever the office still needs to agree a time.

[Homepage](https://www.geogasservices.uk/) · [Enquiries](https://www.geogasservices.uk/contact) · [Gas emergencies](https://cadentgas.com/contactus)

## Make every quote explainable

The pricing page, cover cards, FAQs, brochure and office script should give the same answer. Give one person authority to approve changes and keep an effective date on the master price sheet.

| When or focus | Responsible or scope | Work and acceptance criteria |
| --- | --- | --- |
| Rates | Owner + finance | **Close the missing hour.** Plumbing rates stop at 6 am and resume at 7 am. Get the correct rule for that hour and jobs crossing a time band. Until confirmed, invite a call for a price. Never fill the gap by inference. Confirm which travel, parking and access costs are included. |
| Total cost | Finance + editor | **Show a comparable domestic total.** Hourly figures say “+ VAT” while several fixed services have no VAT label. Confirm the tax treatment and show household totals including applicable VAT and unavoidable charges. Explain the one-hour minimum, subsequent 15-minute units, parts approval and return visits. |
| Cover | Owner + office | **Explain what the monthly price buys.** Starter displays £19 a month. Complete displays “From £19”. Confirm the actual difference and eligibility. Resolve annual service inclusion versus the exclusions. Reconcile £1,500 per claim with the annual fair-use limit, the £300 limit in months 1 to 3 and the £2 monthly increase for boilers aged seven or more before quoting. |
| Proof | Lead engineer | **Verify every trust claim.** Check the trading identity, registration and link, cover documents, contact numbers and what 24-hour availability means. Trace the source and permitted use of each testimonial. Remove unsupported claims, arrival times or ratings. Show real staff and approved work examples. |
| Updates | Office + web team | **Use one approved version everywhere.** Update the website, assistant answers, search snippets, brochure and office reference from the same signed record. Preview edits before publication and keep a reversible history. Check the website and PDFs together when a price changes. |

**Acceptance test.** Give the office and a test visitor the same four scenarios. Compare a 6:30 am plumbing call, a 75-minute evening repair, a landlord visit with an extra appliance and an older boiler on cover. Both should agree on the total or the reason a quote is needed.

[Prices](https://www.geogasservices.uk/pricing) · [Cover](https://www.geogasservices.uk/contracts) · [CAP pricing](https://www.asa.org.uk/advice-online/compulsory-costs-and-charges-vat.html)

## Follow a request to the office

The contact form sends directly. The assistant saves a request before trying to deliver it. The code shows a risk of missing or duplicate requests. Customer records were outside this review.

| When or focus | Responsible or scope | Work and acceptance criteria |
| --- | --- | --- |
| Capture | Engineering | **Make retries safe.** Give each request one reference. Save only necessary details in a protected office list before acknowledging receipt. A second tap or retry should reuse that reference. Distinguish received, awaiting delivery, delivered to the office, contacted and visit confirmed. |
| Recovery | Office + web team | **Test delivery under failure.** In a test environment simulate a timeout, a rejected email, an offline phone and a double tap. Preserve entries on validation errors. Offer a call if saving fails. Flag pending requests, retry safely and reconcile them daily. Confirm the actual inbox and reply path in an authorised live test. |
| Privacy | Owner + editor | **Explain how details are used.** The scan found no internal privacy link on any sitemap page. Link a reviewed notice in the footer and beside every form. Cover purpose, recipients, retention, rights, contact, chat history and controls to clear it. Check consent choices before enabling optional tracking. |
| Marketing | Office | **Separate signups and competition entries.** Newsletter signup currently asks for a name and phone, and can fall back to an enquiry destination. Prefer email alone. Verify the correct list, consent record and unsubscribe or pause signup. Give the competition visible terms, dates, eligibility and an accurate closed state. |
| Assistant | Lead engineer | **Keep the handover optional.** Give urgent safety language a direct route to approved advice. Limit prices and coverage to verified information. Hand off uncertain requests to staff. Keep call, WhatsApp and form access working when the assistant is unavailable. |

**Release evidence.** Show one office record for each accepted test request, including after a retry. A mail server accepting a message is only one step. Resolve the outstanding mail credential review privately, then verify delivery. Record results without customer details.

[Enquiries](https://www.geogasservices.uk/contact) · [ICO privacy](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/individual-rights/individual-rights/right-to-be-informed/) · [ICO marketing](https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/guidance-on-direct-marketing-using-electronic-mail/how-do-we-comply-with-the-pecr-electronic-mail-marketing-rules/) · [CAP promotions](https://www.asa.org.uk/advice-online/promotional-marketing-closing-dates.html)

## Attract the right London work

This plan assumes Geo Gas sells engineering services. Give people searching for “gas supplier in London” a useful answer, then measure enquiries for work the team can actually deliver.

| When or focus | Responsible or scope | Work and acceptance criteria |
| --- | --- | --- |
| Intent | Before release | **Give each search one clear destination.** Use the new London page for “gas engineer London”. Send repair, emergency, installation, service and landlord searches to their specific pages. Use [the supplier guide and search checklist](LONDON-SEO.md) for meter, billing and supplier queries. Confirm any retail energy offer before promoting one. |
| Coverage | First week | **Make the local listing match the business.** Check the existing Google Business Profile, correct categories, real opening hours, phone, website, booking link and service areas. Keep non-public addresses private. Match genuine trade listings and track the profile link separately. Check London and Sussex details on mobile. |
| Evidence | Days 1 to 30 | **Turn three completed jobs into proof.** Collect permission for three London examples, ideally one each for Camden, Islington and Hackney. Include the problem, action, cost basis and outcome without identifying the property. Invite eligible customers equally to leave an honest review, with no reward. |
| Indexing | At launch | **Check what Google can reach.** Inspect Security Issues, Manual Actions and indexing in Search Console after the certificate incident. Submit the current sitemap. Inspect the home, London, repair, CP12 and representative local pages for access and chosen URL. Confirm structured data matches visible information. |
| Expansion | Days 31 to 90 | **Improve existing pages before adding areas.** Use search impressions and qualified jobs to choose among the 15 existing local pages. Compare both boiler-pressure guides and both inspection routes before any merger. Add a borough or Sussex page only for real demand, verified coverage and original information. |

**An example of the route.** A Camden landlord searching for a gas safety record should reach the Camden landlord page, understand appliance charges, see what access is needed and request a check. Test that sequence from both Google and the London page after indexing.

[Find My Supplier](https://findmysupplier.energy/) · [Local results](https://support.google.com/business/answer/7091?hl=en-GB) · [Areas](https://support.google.com/business/answer/9157481?hl=en-GB) · [Reviews](https://support.google.com/business/answer/3474122?hl=en-GB) · [Spam policies](https://developers.google.com/search/docs/essentials/spam-policies) · [Search Console](https://developers.google.com/search/docs/monitor-debug/search-console-start)

## Prove the site is ready

The local preview retained all 51 current sitemap pages and added two London pages, a comics shelf and six issues. Every preview page is reachable within two links of home. The current live Help and Advice page had no incoming link from another sitemap page.

| When or focus | Responsible or scope | Work and acceptance criteria |
| --- | --- | --- |
| Design | Designer + QA | **Run one system across the whole site.** Match the red and gold vans, diamond logo and illustrated crew. Keep the comic on About and the local team on the homepage. Use plain language for prices, safety and forms. Check the phone keyboard, navigation, search, errors and optional assistant. |
| Access | QA + office | **Use actual phones and assistive technology.** Test iPhone Safari and Android Chrome, slow connections, keyboard, screen readers, focus, contrast, 200% zoom, reduced motion and accessible alternatives to the security question. Aim for WCAG 2.2 AA. Automated samples alone cannot establish conformance. |
| Speed | Engineering | **Give the first screen priority.** The live homepage had 29 image tags and the new preview has five. Measure speed separately. Size images for the device, reserve layout space and defer video and optional chat. Aim at the 75th percentile for LCP at most 2.5 seconds, INP at most 200 ms and CLS at most 0.1. |
| Rehearsal | Engineering | **Test the exact build and current content.** The preview uses starter data. Compare live edits privately. Repeat build, dependency, credential and incident checks. Test links, eight old redirects, genuine 404s, indexing, forms, office access and backup restoration. Preserve private settings, bookings and the existing protected server setup. |
| Release | Owner + operations | **Make a reversible switch.** After approval, deploy the reviewed version. Check all six secure addresses, five redirects, the main pages, call links, office receipt, sitemap and restricted administration. Watch failures for an hour and review again the next day. Name the person responsible for reverting the release. |

**Stop and restore the previous verified build.** Roll back on a trust failure, broken safety route, lost or duplicated enquiry, inaccessible critical page or widespread indexing block. Preserve new enquiries and current data. Repeat the same checks after recovery. Investigate certificate faults separately.

[Sitemap](https://www.geogasservices.uk/sitemap.xml) · [Web Vitals](https://web.dev/articles/vitals) · [WCAG 2.2](https://www.w3.org/TR/WCAG22/)

## Measure bookings over 90 days

The business outcome is completed, profitable work. No private Google traffic or booking figures were available for this plan. Treat the growth figures below as proposed targets until the office establishes the baseline.

| When or focus | Responsible or scope | Work and acceptance criteria |
| --- | --- | --- |
| Baseline | Owner + office | **Choose comparable periods.** Use the most recent 28 healthy days before launch and compare with days 63 to 90. Exclude the certificate outage and flag holidays, cold spells and changes in capacity. If historic records are unreliable, use the first 28 healthy days after release and label the comparison accordingly. |
| +20% | Search lead | **Non-brand London search clicks.** Track clicks in Search Console for a fixed group of engineering searches containing London or a served borough. Exclude brand, tariff and supplier-only queries. Review impressions and click-through by page and device. A location in a search does not prove where the customer lives. |
| +15% | Office | **Qualified London requests.** Count each genuine job once across calls, WhatsApp, the form and assistant. Qualify by area served, work required and intent to book. Keep contact taps, accepted requests, office receipt and confirmed visits separate. Track missed calls and the time to first reply. |
| Protect | Owner | **Booking rate and Sussex demand.** Divide confirmed visits by qualified requests for the same group of enquiries and allow equal follow-up time. Aim to maintain or improve this rate. Review completed jobs, cancellations and job contribution after direct costs. Investigate falls in Sussex requests or booking rate. |
| Review | Every week | **Turn the numbers into a decision.** At day 30 investigate missing records and weak local visibility. At day 60 improve the busiest page with poor enquiry quality. At day 90 back the services generating worthwhile work. Show counts beside percentages. For small samples extend the window before changing direction. |

**Keep the reporting simple.** The preview emits interaction events locally. Connect approved reporting only after the privacy review. Keep names, contact details, addresses, full URLs and chat text out of analytics. Report aggregate counts and a short note on the action taken each week.

[Search Console](https://developers.google.com/search/docs/monitor-debug/search-console-start) · [Local results](https://support.google.com/business/answer/7091?hl=en-GB) · [ICO privacy](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/individual-rights/individual-rights/right-to-be-informed/)

## Decisions for the first review

| Decision | Proposed approach until signed off | Responsible |
| --- | --- | --- |
| Everyday Heroes artwork | Confirm the site uses the supplied character files and both original van images. Check the framing on phones and desktop. | Owner and designer |
| Missing plumbing hour, time boundaries, VAT and extras | Refer unpriced cases to the office. Publish totals after verification. | Owner and finance |
| Two £19 offers, annual service, limits, cancellation and eligibility | Confirm the terms, worked examples and member support route in writing. | Owner and office |
| Hours, coverage, registration, safety, photos and testimonials | Keep only claims and material that can be supported. | Lead engineer and owner |
| Request ownership, callback window and failed notification | Assign an office owner and backup, plus a check for unacknowledged requests. | Office manager |
| Privacy, storage, campaign and newsletter | Review the notices and retention with an appropriate adviser. Keep unverified marketing routes off. | Owner |
| Independent certificate alert | Agree who receives warnings and demonstrate one test reaches them. | Operations |
| Search and booking data | Confirm access and choose the periods and services before comparing results. | Owner and search lead |

## Weekly review record

Use one row per region, channel and service group. Compare qualified and booked counts from the same group with equal follow-up. Use “unavailable” for missing data. Count each job once in the office record, even if a customer uses several channels.

| Period | Region and service | Channel | Qualified | Booked | Completed | Booking rate | Failure or delay | Action and owner |
| --- | --- | --- | ---: | ---: | ---: | ---: | --- | --- |

Separate search measures from office outcomes. For each reporting period record the query group, impressions, clicks, landing page and resulting change. Compare against the baseline using (current − baseline) ÷ baseline. When the baseline is zero, report the absolute change. Keep job margins in the private office report only.

## Evidence and limits

The page checklist records the 24 December sitemap review. The [development verification notes](LONDON-OVERHAUL.md) contain the earlier local build tests. Review the operations copy of `ops/CERTIFICATE-RENEWAL.md` for the six-host verification procedure, activation checks and event handling. The dates and results refer to the observed certificate only. No release is scheduled by this plan. All timings are estimates.
