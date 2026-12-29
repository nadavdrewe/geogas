const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const { createHash } = require("node:crypto");
const artwork = require("./crew-artwork.json");

// Pin the approved originals and the exact web copies. Checking both keeps
// a changed drawing from passing just because its thumbnail was regenerated.
for (const [file, expected] of Object.entries(artwork)) {
  const data = fs.readFileSync(path.join(__dirname, "..", "public", file));
  assert.equal(
    createHash("sha256").update(data).digest("hex"),
    expected,
    "Original Everyday Heroes artwork changed: " + file,
  );
}
console.log(
  "Verified " +
    Object.keys(artwork).length +
    " original and published artwork files.",
);

const root = path.join(__dirname, "..", ".next-build", "server", "app");
let pages = 0;
let anchors = 0;
let faqPages = 0;

function inspect(directory) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const file = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      inspect(file);
      continue;
    }
    if (!entry.name.endsWith(".html")) continue;
    const html = fs.readFileSync(file, "utf8");
    assert.ok(
      !html.includes('aria-label="Close competition entry"'),
      `${file}: competition popup must not mount`,
    );
    assert.doesNotMatch(
      html,
      /\/geo\/(?:job-[a-z-]+|everyday-heroes(?:-small)?|boiler-hero)\.webp/,
      file + " contains retired redraws",
    );
    // Every illustrated header must use a pinned, original portrait.
    for (const [, src] of html.matchAll(
      /<img [^>]*src="(\/geo\/crew\/[^"]+)"/g,
    )) {
      assert.ok(
        Object.hasOwn(artwork, src.slice(1)),
        "Unapproved portrait on " + file,
      );
    }
    if (html.includes('class="gg-mast-art"')) {
      const src = html.match(
        /class="gg-mast-art"[^>]*><img [^>]*src="([^"]+)"/,
      )?.[1];
      assert.ok(
        src?.startsWith("/geo/crew/") && Object.hasOwn(artwork, src.slice(1)),
        "Unexpected page illustration on " + file,
      );
    }
    pages++;
    const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]);
    for (const nav of html.matchAll(
      /<nav\b[^>]*class="section-links"[^>]*>([\s\S]*?)<\/nav>/g,
    )) {
      for (const link of nav[1].matchAll(/href="#([^"]+)"/g)) {
        assert.equal(
          ids.filter((id) => id === link[1]).length,
          1,
          `${file}: invalid contents link #${link[1]}`,
        );
        anchors++;
      }
    }
    if (ids.includes("page-faq")) {
      assert.match(html, /<details[\s>]/, `${file}: missing FAQ disclosures`);
      assert.match(html, /Expand all/, `${file}: missing disclosure controls`);
      faqPages++;
    }
  }
}

inspect(root);
assert.ok(
  pages > 0 && anchors > 0 && faqPages > 0,
  "Expected generated public pages and navigation",
);
console.log(
  `Public HTML checks passed: ${pages} pages, ${anchors} contents anchors, ${faqPages} FAQ pages.`,
);

// Check the HTML Google can fetch, including the static output for [slug].
const sitemap = fs.readFileSync(path.join(root, "sitemap.xml.body"), "utf8");
const locations = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(
  (match) => new URL(match[1]),
);
const paths = new Set(locations.map((url) => url.pathname));
assert.equal(paths.size, locations.length, "Duplicate sitemap path");
for (const route of [
  "/",
  "/gas-engineer-london",
  "/gas-supplier-london",
  "/boiler-repair",
  "/landlord-gas-safety-certificate",
  "/pricing",
  "/contact",
]) {
  assert.ok(paths.has(route), "Missing sitemap path " + route);
}
const datedPages = new Map();
for (const [, entry] of sitemap.matchAll(/<url>([\s\S]*?)<\/url>/g)) {
  const modified = entry.match(/<lastmod>([^<]+)<\/lastmod>/)?.[1];
  if (!modified) continue;
  const route = new URL(entry.match(/<loc>([^<]+)<\/loc>/)[1]).pathname;
  assert.match(modified, /^\d{4}-\d{2}-\d{2}$/);
  assert.equal(new Date(modified).toISOString().slice(0, 10), modified);
  assert.ok(Date.parse(modified) <= Date.now(), route + " has a future edit date");
  datedPages.set(route, modified);
}
for (const route of [
  "/gas-engineer-london", "/gas-pressure-regulator", "/boiler-not-igniting",
  "/boiler-pressure-dropping", "/boiler-keeps-losing-pressure",
  "/gas-safety-certificate", "/landlord-gas-safety-certificate", "/about",
]) {
  assert.ok(datedPages.has(route), route + " missing substantive edit date");
}
const register = "https://find-and-update.company-information.service.gov.uk/company/09115378";
const gasSafeLookup = "https://www.gassaferegister.co.uk/find-an-engineer-or-check-the-register/";
const logoPath = "/img/geologowhite.png";
const logo = fs.readFileSync(path.join(__dirname, "..", "public", logoPath));
assert.ok(logo.readUInt32BE(16) >= 112 && logo.readUInt32BE(20) >= 112);
const manifest = JSON.parse(
  fs.readFileSync(path.resolve(root, "../../routes-manifest.json"), "utf8"),
);
for (const [source, destination] of Object.entries({
  "/home": "/",
  "/about-us": "/about",
  "/team": "/about#about-team",
  "/our-team": "/about#about-team",
  "/meet-the-team": "/about#about-team",
  "/sitemap": "/guides",
  "/sitemap.html": "/guides",
  "/book": "/contact",
  "/book-now": "/contact",
  "/contact-us": "/contact",
  "/contactus": "/contact",
  "/contact.html": "/contact",
  "/boiler-repairs": "/boiler-repair",
})) {
  const rule = manifest.redirects.find((entry) => entry.source === source);
  assert.equal(rule?.destination, destination, source);
  assert.equal(rule.statusCode, 308, source);
  assert.ok(paths.has(destination.split("#")[0]) && !paths.has(source), source);
}
const graph = new Map();
const titles = new Set();
const descriptions = new Set();
const canonicalSite = locations[0].origin;
const place = "ChIJi1OFvlkbdkgRrG3HVVkmLrk";
const profile = "https://www.google.com/maps/search/?api=1&query=Geo+Gas+Services&query_place_id=" + place;
const writeReview = "https://search.google.com/local/writereview?placeid=" + place;
let structured = 0;
for (const url of locations) {
  const route = url.pathname;
  assert.equal(url.origin, canonicalSite, "Mixed sitemap hosts");
  const filename = (route === "/" ? "index" : route.slice(1)) + ".html";
  const html = fs.readFileSync(path.join(root, filename), "utf8");
  // The two navigation shortcuts should carry the same service as the page.
  // Mixed-service pages must let the visitor choose.
  const bodyLinks = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1] ?? "";
  const services = new Set(
    [...bodyLinks.matchAll(/href="\/contact\?service=([a-z-]+)#request"/g)]
      .map((match) => match[1]),
  );
  // Reading a fictional incident does not select a job for the visitor.
  let job = services.size === 1 && !route.startsWith("/comics/")
    ? [...services][0] : "";
  if (/^\/gas-engineer-(london|camden|hackney|islington)$/.test(route))
    job = "gas-engineer-london";
  if (route === "/contracts") job = "contracts";
  const booking = job ? "/contact?service=" + job + "#request" : "/contact#request";
  const visit = html.match(/<a class="gg-mobile-visit"[^>]*href="([^"]+)"/)?.[1];
  const quick = html.match(/<nav class="gg-search-shortcuts"[^>]*>([\s\S]*?)<\/nav>/)?.[1] ?? "";
  assert.equal(visit, booking, route + " mobile visit");
  assert.ok(quick.includes('href="' + booking + '"'), route + " quick visit");
  const footer = html.match(/<footer[^>]*>([\s\S]*?)<\/footer>/)?.[1] ?? "";
  assert.ok(footer.includes('href="/about#company-details"'), route + " missing company link");
  assert.match(footer, /href="\/about#gas-safe"[^>]*>Gas Safe business (?:<!-- -->)?526079/);
  if (route === "/about" || route === "/gas-engineer-london") {
    const body = html.match(/<main[^>]*>([\s\S]*?)<\/main>/)?.[1] ?? "";
    assert.ok(body.includes('href="' + gasSafeLookup + '"'));
    assert.match(body, /<strong>526079<\/strong>/);
  }
  if (route === "/") {
    const strip = html.match(/<div class="gg-strip">([\s\S]*?)<\/div>/)?.[1] ?? "";
    assert.match(strip, /href="\/gas-engineer-london"[^>]*>.*?London gas repairs/);
    assert.match(strip, /href="\/about#gas-safe"/);
    assert.match(html, /href="\/#home-team"/);
    assert.match(html, /id="home-team"/);
    const feature = html.match(/<article id="london-gas-repairs"[^>]*>([\s\S]*?)<\/article>/)?.[1] ?? "";
    assert.match(feature, /href="\/gas-engineer-london">Gas repairs in London/);
    assert.ok(feature.includes('href="/contact?service=gas-engineer-london#request"'));
    assert.ok(feature.includes('href="/gas-engineer-london#home-pricing"'));
    assert.ok(feature.includes('/geo/crew/geo_normal.webp'));
    assert.ok(html.indexOf('id="london-gas-repairs"') < html.indexOf('class="gg-grid gg-jobs"'));
    for (const id of ["repair-w2", "repair-w9", "repair-sw15", "london-areas", "gas-turned-off"]) {
      assert.ok(html.includes('href="/gas-engineer-london#' + id + '"'));
    }
  }
  if (route === "/about") {
    assert.equal(html.match(/id="about-team"/g)?.length, 1);
    assert.equal(html.match(/id="company-details"/g)?.length, 1);
    assert.equal(html.match(/id="gas-safe"/g)?.length, 1);
    assert.match(html, /individual licence number/);
    assert.ok(html.includes('href="' + register + '"'));
    assert.match(html, /64 Star Street, London, England, W2 1QG/);
    assert.match(html, /gas-safe-register-check\.htm/);
  }
  // A separate preload can fetch the fallback in addition to the selected source.
  assert.doesNotMatch(html, /<link [^>]*href="\/geo\/hero-westminster/);
  const sky = html.match(/<picture class="gg-skyline"[^>]*>(.*?)<\/picture>/)?.[1];
  if (route === "/" || route === "/gas-engineer-london") {
    assert.ok(sky, route + " needs a responsive skyline");
    const sources = [...sky.matchAll(/<source [^>]+>/g)].map((m) => m[0]);
    assert.equal(sources.length, 3);
    for (const [index, file] of [
      "hero-westminster-mobile.avif",
      "hero-westminster-mobile.webp",
      "hero-westminster.avif",
    ].entries()) {
      assert.ok(sources[index].includes('/geo/' + file));
      assert.ok(sources[index].includes('type="image/' + file.split(".")[1] + '"'));
      assert.equal(sources[index].includes('media="(max-width: 800px)"'), index < 2);
    }
    assert.match(sky, /<img [^>]*src="\/geo\/hero-westminster\.webp"/);
    assert.match(sky, /fetchpriority="high"/i);
    // Automatic portrait preloads used to compete with the skyline and text.
    assert.doesNotMatch(html, /<link [^>]*href="\/geo\/crew\//);
    const portraits = html.match(/<div class="gg-crew"[^>]*>(.*?)<\/div>/)?.[1] ?? "";
    for (const [image] of portraits.matchAll(/<img [^>]+>/g)) {
      assert.match(image, /loading="eager"/);
      assert.match(image, /fetchpriority="low"/i);
    }
  } else {
    assert.equal(sky, undefined, route + " must skip the skyline");
  }
  assert.ok(
    !/class="[^"]*\bfa-(?:regular|solid|brands)\b/.test(html),
    route + " needs inline icons",
  );
  assert.equal(
    html.match(/class="gg-assist-trigger"/g)?.length,
    1,
    route + " needs a single assistant",
  );
  assert.ok(
    html.includes('class="whatsapp-widget__trigger"'),
    route + " needs WhatsApp",
  );
  if (["/", "/contracts", "/about", "/gas-engineer-london"].includes(route)) {
    for (const link of [
      "search.google.com/local/writereview?",
      "checkatrade.com/give-feedback/",
      "trustpilot.com/evaluate/",
      "facebook.com/GeoGasServices/reviews/",
      "hamuch.com/69508/",
    ])
      assert.ok(html.includes(link), route + " missing " + link);
  }
  const links = new Set();
  for (const [, href] of html.matchAll(/<a\b[^>]*?\shref="([^"]+)"/g)) {
    const target = new URL(href, url);
    if (target.origin === canonicalSite && paths.has(target.pathname)) {
      links.add(target.pathname);
    }
  }
  graph.set(route, links);
  const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
  assert.ok(title && !titles.has(title), route + " needs a distinct title");
  titles.add(title);
  const description = html.match(
    /<meta name="description" content="([^"]+)"/,
  )?.[1];
  assert.ok(
    description && !descriptions.has(description),
    route + " needs a distinct description",
  );
  assert.ok(!/Sussex and Sussex/i.test(html), route + " repeats the region");
  descriptions.add(description);
  assert.equal(url.protocol, "https:");
  assert.ok(
    !url.search && !url.hash,
    "Sitemap must contain canonical routes only",
  );
  const ogUrl = html.match(/<meta property="og:url" content="([^"]+)"/)?.[1];
  assert.equal(new URL(ogUrl).href, url.href, route + " social URL mismatch");
  assert.doesNotMatch(
    html,
    /<meta name="robots" content="[^"]*noindex/i,
    route,
  );
  assert.equal((html.match(/<h1\b/g) || []).length, 1, route + " needs one H1");
  const canonicals = [
    ...html.matchAll(/<link rel="canonical" href="([^"]+)"/g),
  ];
  assert.equal(canonicals.length, 1, route + " needs one canonical");
  assert.equal(
    new URL(canonicals[0][1]).href,
    url.href,
    route + " canonical mismatch",
  );
  for (const [, json] of html.matchAll(
    /<script type="application\/ld\+json">([^<]+)<\/script>/g,
  )) {
    const data = JSON.parse(json);
    assert.ok(
      data["@context"] && data["@type"],
      route + " missing schema context or type",
    );
    if (data["@type"] === "HVACBusiness") {
      assert.equal(data.legalName, "Geo Gas Services London Limited");
      assert.equal(data.identifier.value, "09115378");
      assert.equal(data.hasCertification["@type"], "Certification");
      assert.equal(data.hasCertification.certificationIdentification, "526079");
      assert.equal(data.hasCertification.issuedBy.name, "Gas Safe Register");
      assert.ok(!data.sameAs.includes(gasSafeLookup));
      assert.equal(data.identifier.url, register);
      assert.ok(data.sameAs.includes(register), route + " missing official record");
      assert.equal(data.logo, canonicalSite + logoPath);
      assert.ok(data.sameAs.includes(profile), route + " missing Google identity");
      assert.ok(!data.sameAs.includes(writeReview), route + " links to review form as identity");
    }
    if (data["@type"] === "Service") {
      const main = html.match(/<main[^>]*>([\s\S]*?)<\/main>/)?.[1] ?? "";
      if (route === "/gas-engineer-london") {
        assert.ok(main.includes('href="#london-reviews"'), "Missing London reviews shortcut");
        assert.ok(main.includes('id="london-reviews"'), "Missing London reviews section");
      } else {
        assert.ok(main.includes('href="#customer-reviews"'), route + " missing reviews shortcut");
        assert.ok(main.includes('id="customer-reviews"'), route + " missing reviews section");
        assert.ok(main.includes('href="/gas-engineer-london#london-reviews"'), route + " missing review options");
        if (route.includes("boiler-repair")) {
          assert.ok(main.includes('href="/gas-engineer-london#london-repairs"'), route + " missing repair examples");
        }
      }
      assert.ok(main.includes('href="' + profile.replaceAll("&", "&amp;") + '"'), route + " missing Maps link");
      assert.ok(main.includes('href="' + writeReview + '"'), route + " missing Google feedback link");
    }
    if (data["@type"] === "BreadcrumbList") {
      const trail = data.itemListElement;
      assert.equal(
        trail.at(-1).item,
        url.href,
        route + " incorrect breadcrumb destination",
      );
      for (const [index, crumb] of trail.entries()) {
        assert.equal(crumb.position, index + 1);
        assert.ok(
          paths.has(new URL(crumb.item).pathname),
          route + " missing breadcrumb page",
        );
      }
    }
    structured++;
  }
  if (route === "/") {
    assert.match(html, /href="\/gas-engineer-london"/);
    assert.match(html, /href="\/contact#request"/);
  }
}
// Only real anchors in the rendered HTML count towards discovery.
const reachable = new Set(["/", ...graph.get("/")]);
for (const first of graph.get("/")) {
  for (const second of graph.get(first)) reachable.add(second);
}
for (const route of paths) {
  assert.ok(reachable.has(route), route + " is more than two links from home");
}
assert.ok(structured > 0, "Expected JSON-LD");
console.log(
  `Sitemap checks passed for ${paths.size} pages and ${structured} JSON-LD blocks.`,
);

const pageOutput = (name) =>
  fs.readFileSync(path.join(root, name + ".html"), "utf8");
for (const seed of [
  require("../content/services/boiler-repair.json"),
  require("../content/location-services/boiler-repair-camden.json"),
  require("../content/brands/vaillant-boiler-repair.json"),
]) {
  const html = pageOutput(seed.slug);
  for (const { quote } of seed.reviews) {
    assert.ok(!html.includes(quote), seed.slug + " still publishes an unsourced testimonial");
  }
}
const supplier = pageOutput("gas-supplier-london");
assert.match(supplier, /<h1[^>]*>Who is my gas supplier.*?in London\?/);
assert.match(supplier, /href="https:\/\/findmysupplier\.energy\/"/);
assert.match(supplier, /href="tel:0800111999"/);
assert.doesNotMatch(supplier, /"@type":"Service"/);
const guide = supplier.match(/<main[^>]*>([\s\S]*?)<\/main>/)?.[1] ?? "";
for (const fragment of ["find-supplier", "moving-in", "compare-gas-tariffs"]) {
  assert.ok(
    guide.includes('id="' + fragment + '"'),
    "Missing guide target " + fragment,
  );
}
assert.ok((guide.match(/<summary[ >]/g) ?? []).length >= 5);
assert.match(guide, /MPRN/);
assert.match(guide, /serial number/i);
const numbers = guide.match(/<input\b[^>]*>/g) ?? [];
assert.equal(
  numbers.length,
  5,
  "Expected usage and two pairs of tariff prices",
);
for (const [index, input] of numbers.entries()) {
  assert.match(
    input,
    index === 0 ? /inputMode="numeric"/i : /inputMode="decimal"/i,
  );
  assert.doesNotMatch(input, /\s(?:name|form)=/i);
}
assert.doesNotMatch(
  guide,
  /<form\b/i,
  "Keep address entry on Find My Supplier",
);
assert.match(guide, /href="#compare-gas-tariffs"/);
const handover = "/info/london-gas-handover.pdf";
for (const page of [guide, pageOutput("landlord-gas-safety-certificate")]) {
  assert.ok(page.includes('href="' + handover + '"'));
}
assert.equal(
  fs
    .readFileSync(path.join(__dirname, "..", "public", handover))
    .subarray(0, 5)
    .toString(),
  "%PDF-",
);
assert.ok(graph.get("/gas-supplier-london").has("/gas-engineer-london"));
assert.ok(graph.get("/gas-supplier-london").has("/boiler-repair"));
for (const source of [
  "index",
  "gas-engineer-london",
  "guides",
  "faq",
  "gas-engineer",
  "help-and-advice",
  "landlord-gas-safety-certificate",
  "gas-engineer-camden",
  "gas-engineer-hackney",
  "gas-engineer-islington",
]) {
  assert.ok(
    pageOutput(source).includes('href="/gas-supplier-london"'),
    source + " needs a supplier guide link",
  );
}
const booking = pageOutput("contact");
assert.equal((booking.match(/id="request"/g) ?? []).length, 1);
assert.match(booking, /<main[^>]+id="request"[^>]*>[\s\S]*?class="gg-notice"[\s\S]*?href="tel:0800111999"[\s\S]*?class="gg-enquiry gg-section"/);
const london = pageOutput("gas-engineer-london");
assert.match(london, /<h1[^>]*>Gas repairs <span>in London<\/span>/);
const followUp = london.match(/<section [^>]*id="gas-turned-off"[\s\S]*?<\/section>/)?.[0] ?? "";
assert.match(followUp, /href="tel:0800111999"[\s\S]*?The call is free[\s\S]*?Are gas leak repairs free\?/);
assert.match(followUp, /we charge for[\s\S]*?href="#home-pricing"/);
for (const support of ["https://cadentgas.com/getting-your-gas-back-on", "https://www.sgn.co.uk/extrahelp"]) {
  assert.ok(followUp.includes('href="' + support + '"'));
  assert.ok(followUp.indexOf(support) < followUp.indexOf("/contact?service=gas-engineer-london#request"));
}
assert.ok(london.includes('href="/gas-supplier-london#find-supplier"'));
assert.ok(supplier.includes('href="/gas-engineer-london#gas-turned-off"'));
assert.ok(supplier.includes('id="find-supplier"'));
assert.ok(london.includes('href="/contact?service=gas-engineer-london#request"'));
assert.match(london, /id="after-gas-safety-check"/);
const repairSheet = "/info/london-gas-repair-follow-up.pdf";
for (const page of [london, pageOutput("landlord-gas-safety-certificate")]) {
  assert.ok(page.includes('href="' + repairSheet + '"'));
}
assert.equal(
  fs.readFileSync(path.join(__dirname, "..", "public", repairSheet), "ascii").slice(0, 5),
  "%PDF-",
);
for (const suffix of ["", "-camden", "-islington"]) {
  const landlord = pageOutput("landlord-gas-safety-certificate" + suffix);
  assert.ok(landlord.includes('href="/gas-engineer-london#after-gas-safety-check"'));
}
assert.match(pageOutput("gas-safety-certificate"), /href="\/gas-engineer-london#gas-turned-off"/);
for (const slug of ["gas-safety-certificate", "landlord-gas-safety-certificate"]) {
  const output = pageOutput(slug);
  assert.equal((output.match(/id="repair-after-check"/g) || []).length, 1);
  assert.ok(output.includes('href="#repair-after-check"'));
  assert.ok(output.includes('href="/contact?service=' + slug + '#request"'));
  assert.ok(output.includes('href="https://www.hse.gov.uk/gas/'));
  assert.ok(output.includes(slug.startsWith("landlord")
    ? 'href="/pricing#servicing-prices"'
    : 'href="/boiler-repair#repair-cost"'));
}
const examples =
  london.match(/<section [^>]*id="london-repairs"[\s\S]*?<\/section>/)?.[0] ?? "";
assert.equal((examples.match(/<article\b/g) ?? []).length, 3);
assert.match(examples, /www\.checkatrade\.com\/trades\/geogasserviceslondon\/reviews/);
assert.ok(examples.indexOf('href="tel:0800111999"') >= 0);
assert.ok(examples.indexOf('href="tel:0800111999"') < examples.indexOf("<article"));
for (const [district, link] of [
  ["W2", "#gas-turned-off"],
  ["W9", "/contact?service=plumbing#request"],
  ["SW15", "/contact?service=gas-engineer-london#request"],
]) {
  const report = examples.split("<article ").slice(1).find((s) =>
    s.startsWith('id="repair-' + district.toLowerCase() + '"'),
  );
  assert.ok(report?.includes('href="' + link + '"'), district + " repair link");
}
for (const [source, id] of [
  ["about", "london-repairs"],
  ["gas-engineer", "london-repairs"],
  ["boiler-not-heating-water", "repair-w9"],
  ["boiler-thermostat", "repair-sw15"],
]) {
  assert.ok(pageOutput(source).includes('href="/gas-engineer-london#' + id + '"'), source);
}
const partsQuestions = new Set();
for (const slug of ["boiler-thermostat", "boiler-diverter-valve", "boiler-expansion-vessel", "pressure-relief-valve", "thermostatic-radiator-valve"]) {
  const guide = pageOutput(slug);
  assert.ok(datedPages.has("/" + slug));
  assert.ok(guide.includes('href="#repair-quote"') && guide.includes('id="repair-quote"'));
  assert.ok(guide.includes('href="/gas-engineer-london#repair-estimate"'));
  const faq = guide.match(/<section [^>]*id="page-faq"[\s\S]*?<\/section>/)?.[0];
  assert.ok(faq && !faq.includes("Can this part always be repaired"), slug);
  partsQuestions.add(faq);
}
assert.equal(partsQuestions.size, 5);
assert.ok(london.includes('id="repair-estimate"'));
for (const html of [london, pageOutput("boiler-repair"), pageOutput("emergency-boiler-repair")]) {
  if (html.includes("estimated labour")) assert.ok(html.includes("Parts including VAT (£, optional)"));
}
const londonPrices = london.match(/<section [^>]*id="home-pricing"[\s\S]*?<\/section>/)?.[0] ?? "";
assert.match(londonPrices, /href="\/contact\?service=gas-engineer-london#request"/);
assert.doesNotMatch(londonPrices, /gg-trades|service=(?:plumbing|drains)#/);
assert.match(londonPrices, /href="\/pricing#callout-rates"/);
if (londonPrices.includes("estimated labour")) {
  assert.equal((londonPrices.match(/<select\b/g) ?? []).length, 2);
  const bands = [...londonPrices.matchAll(/<th scope="row">([^<]+)<\/th><td>£([\d.]+)<\/td><td>£([\d.]+)<\/td>/g)];
  assert.ok(bands.length > 0);
  assert.deepEqual(
    bands.map((row) => row[1]),
    [...londonPrices.split("</select>")[0].matchAll(/<option [^>]*>([^<]+)<\/option>/g)].map((row) => row[1]),
  );
  const lowest = Math.min(...bands.map((row) => Number(row[2])));
  const hero = london.match(/<section class="gg-title gg-london gg-burst">([\s\S]*?)<\/section>/)?.[1] ?? "";
  assert.ok(hero.replace(/<!-- -->/g, "").includes("£" + lowest.toFixed(2).replace(/\.00$/, "") + " including VAT"));
  const home = pageOutput("index").replace(/<!-- -->/g, "");
  const featured = home.match(/<article id="london-gas-repairs"[^>]*>([\s\S]*?)<\/article>/)?.[1] ?? "";
  const first = "£" + lowest.toFixed(2).replace(/\.00$/, "");
  assert.ok(featured.includes(first + " for the first hour"));
  assert.ok(featured.includes("including VAT. Parts extra."));
  assert.ok(home.includes("London labour from " + first));
  assert.match(londonPrices, /including VAT/);
  assert.doesNotMatch(londonPrices, /NaN|Infinity/);
}
for (const area of ["camden", "islington", "hackney"]) {
  const local = pageOutput("gas-engineer-" + area);
  assert.match(local, /href="\/contact\?service=gas-engineer-london#request"/);
  assert.doesNotMatch(local, /href="\/contact\?service=gas-engineer#request"/);
  assert.match(local, /href="\/gas-engineer-london#home-pricing"/);
}
for (const source of ["pricing", "services"]) {
  assert.match(pageOutput(source), /href="\/gas-engineer-london#home-pricing"/);
}
assert.match(london, /href="tel:0800111999"/);
assert.match(pageOutput("gas-engineer"), /href="\/gas-engineer-london#gas-turned-off"/);
for (const [brand, host] of Object.entries({
  baxi: "warranty.baxi.co.uk",
  "glow-worm": "www.glow-worm.co.uk",
  ideal: "idealheating.com",
  vaillant: "vaillant.co.uk",
  "worcester-bosch": "www.worcester-bosch.co.uk",
})) {
  const slug = brand + "-boiler-repair";
  const body = pageOutput(slug).match(/<main[^>]*>([\s\S]*?)<\/main>/)?.[1] ?? "";
  const cover = body.match(/<section id="boiler-cover"[\s\S]*?<\/section>/)?.[0] ?? "";
  assert.ok(datedPages.has("/" + slug), slug);
  assert.match(body, /href="tel:0800111999"[\s\S]*?href="#boiler-cover"/, slug);
  assert.ok(cover.includes('href="https://' + host + '/'), slug);
  assert.ok(cover.includes('href="/gas-engineer-london#home-pricing"'), slug);
  assert.ok(cover.includes('href="/boiler-repair#repair-cost"'), slug);
  assert.ok(body.includes('href="/contact?service=boiler-repair#request"'), slug);
}
for (const route of paths) {
  if (!/-(camden|hackney|islington)$/.test(route)) continue;
  assert.ok(datedPages.has(route), route + " missing borough update date");
  const body = pageOutput(route.slice(1)).match(/<main[^>]*>([\s\S]*?)<\/main>/)?.[1] ?? "";
  assert.doesNotMatch(body, /urgent faults and unsafe situations/, route);
  assert.match(body, /class="gg-notice"[\s\S]*?href="tel:0800111999"/, route);
  if (/^\/(gas-engineer|(?:emergency-)?boiler-repair)-/.test(route)) {
    const area = route.split("-").at(-1);
    assert.match(body, /href="#council-repairs"/, route);
    const panel = body.match(/<section [^>]*id="council-repairs"[\s\S]*?<\/section>/)?.[0] ?? "";
    assert.ok(panel.includes('href="https://www.' + area + '.gov.uk/'), route);
    assert.ok(!panel.includes('href="/contact'), route);
  }
  if (route.startsWith("/gas-engineer-")) {
    assert.match(body, /Gas turned off after a visit|A fault after a landlord check|Hot taps but cold radiators/, route);
    assert.doesNotMatch(body, /How quickly can you attend\?/, route);
  }
  assert.ok(
    london.includes('href="' + route + '"'),
    route + " missing from London",
  );
  assert.ok(
    pageOutput(route.slice(1)).includes('href="/gas-engineer-london"'),
    route + " missing London link",
  );
}
for (const slug of ["gas-engineer", "boiler-repair", "emergency-boiler-repair"]) {
  const body = pageOutput(slug).match(/<main[^>]*>([\s\S]*?)<\/main>/)?.[1] ?? "";
  assert.match(body, /href="#local-visits"/, slug);
  const visits = body.match(/<section [^>]*id="local-visits"[\s\S]*?<\/section>/)?.[0] ?? "";
  assert.ok(visits.includes('href="/gas-engineer-london"'), slug);
  assert.ok(visits.includes('href="tel:+441444212395"'), slug);
  const places = slug === "emergency-boiler-repair" ? ["camden", "islington"] : ["camden", "hackney", "islington"];
  for (const area of places) {
    const route = "/" + slug + "-" + area;
    assert.ok(visits.includes('href="' + route + '"'), route);
    assert.equal(body.split('href="' + route + '"').length, 2, route + " repeated");
  }
}
for (const slug of ["boiler-repair", "emergency-boiler-repair"]) {
  const page = pageOutput(slug);
  const main = page.match(/<main[^>]*>([\s\S]*?)<\/main>/)?.[1] ?? "";
  assert.match(main, /id="repair-cost"/);
  assert.match(main, /href="#repair-cost"/);
  assert.match(main, /href="tel:0800111999"/);
  assert.match(main, /href="tel:[^"]+">[^<]*(?:<svg[\s\S]*?<\/svg>)?[^<]*(?:Urgent|24\/7)/);
  assert.match(main, /href="\/contact\?service=(?:emergency-)?boiler-repair#request"/);
}
assert.ok(graph.get("/gas-supplier-london").has("/emergency-boiler-repair"));
assert.ok(graph.get("/gas-engineer-london").has("/boiler-repair"));
assert.match(guide, /We don’t sell gas/);
const poses = [
  "sophia_normal",
  "james_hero",
  "geo_normal",
  "aaron_hero",
  "matthew_normal",
  "mia_normal",
];
for (const page of ["index", "gas-engineer-london"]) {
  const crew =
    pageOutput(page).match(
      /<div class="gg-crew"[^>]*>([\s\S]*?)<\/div>/,
    )?.[1] ?? "";
  assert.deepEqual(
    [...crew.matchAll(/src="([^"]+)"/g)].map((m) => m[1]),
    (page === "index"
      ? poses
      : ["james_hero", "geo_normal", "aaron_hero", "matthew_normal"]
    ).map((p) => "/geo/crew/" + p + ".webp"),
    "Unexpected team lineup on " + page,
  );
}
assert.match(pageOutput("index"), /class="gg-rate-finder"/);
for (const name of ["index", "gas-engineer-london"]) {
  assert.match(pageOutput(name), /href="\/pricing#servicing-prices"/);
}
assert.match(pageOutput("faq"), /id="question-search"/);
const customerFaq = pageOutput("faq").split("</main>")[0];
for (const [id, href] of [
  ["repair-cost", "/gas-engineer-london#home-pricing"],
  ["one-off", "/contact?service=gas-engineer-london#request"],
  ["boiler-fault", "/contact?service=boiler-repair#request"],
  ["areas", "/gas-engineer-london#london-areas"],
]) {
  const answer = customerFaq.split('id="faq-item-' + id + '"')[1]?.split("</details>")[0];
  assert.ok(answer?.includes('href="' + href + '"'), "Missing FAQ route " + id);
}
assert.match(pageOutput("guides"), /id="guide-search"/);
const indexLinks = [...pageOutput("guides").split("</main>")[0].split('id="guide-search"')[1].matchAll(
  /<a class="seo-page__link" href="([^"]+)"|<a [^>]*href="(\/comics(?:\/[a-z-]+)?)"/g,
)].map((match) => match[1] || match[2]);
assert.equal(indexLinks[0], "/gas-engineer-london");
assert.deepEqual(
  indexLinks.slice().sort(),
  [...paths].filter((url) => url !== "/guides").sort(),
  "The public guide index must link once to every other sitemap page",
);
const prices = pageOutput("pricing");
assert.doesNotMatch(pageOutput("contracts"), /\/info\/price\.txt/);
assert.match(pageOutput("contracts"), /href="\/pricing#callout-rates"/);
for (const sheet of [pageOutput("index"), prices]) {
  const rows = sheet.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "").replace(/<!-- -->/g, "");
  const netPrices = [...rows.matchAll(/£(\d+(?:\.\d{1,2})?) \+ VAT \/ hour/g)];
  assert.ok(netPrices.length > 0);
  for (const [rate, net] of netPrices) {
    const pence = Math.round(Number(net) * 100);
    const total = ((pence + Math.round(pence / 5)) / 100).toFixed(2).replace(/\.00$/, "");
    assert.ok(rows.includes("£" + total + " incl. VAT</strong><small>" + rate + "</small>"), rate);
  }
  assert.ok(rows.includes('href="/gas-engineer-london#home-pricing"'));
}
const plannedRates =
  /<dt>(?:Boiler servicing|Landlord gas inspection)[^<]*<\/dt><dd>[^<]*<\/dd>/gi;
assert.deepEqual(
  london.match(plannedRates),
  prices.match(plannedRates),
  "Planned London visit prices must match the pricing page",
);
for (const job of ["gas-engineer", "plumbing", "drains"]) {
  assert.ok(
    prices.includes('href="/contact?service=' + job + '#request"'),
    "Missing booking link for " + job,
  );
}
const contact = pageOutput("contact");
assert.match(
  contact,
  /class="gg-urgent"[^>]*>[\s\S]*?src="\/geo\/crew\/matthew_normal\.webp"/,
);
for (const van of ["van1", "van2"])
  assert.ok(
    pageOutput("about").includes('src="/cartoons/' + van + '.jpeg"'),
    "Missing original van",
  );

const about = pageOutput("about");
const profileImages = [
  ...about.matchAll(
    /<span class="gg-profile-picture"><img [^>]*?src="([^"]+)"/g,
  ),
];
assert.equal(
  profileImages.length,
  6,
  "Expected the six original team portraits",
);
for (const [, src] of profileImages) {
  assert.ok(
    src.startsWith("/geo/crew/") && Object.hasOwn(artwork, src.slice(1)),
    "Unknown team artwork",
  );
}
assert.doesNotMatch(about, /src="\/geo\/team-comic/);
const issues = [...paths].filter((route) => route.startsWith("/comics/"));
const library = pageOutput("comics");
assert.ok(issues.length >= 6, "Some comics are missing from the sitemap");
assert.doesNotMatch(
  library,
  /src="\/geo\/(?:team-comic|crew\/(?:mia|sophia)_)/,
);
const covers = [
  ...library.matchAll(/src="(\/geo\/comics\/covers\/[^"]+\.webp)"/g),
].map((match) => match[1]);
assert.equal(new Set(covers).size, issues.length, "Missing comic preview");
for (const cover of covers) {
  const file = path.join(__dirname, "..", "public", cover);
  assert.ok(
    fs.statSync(file).size <
      fs.statSync(file.replace(path.sep + "covers" + path.sep, path.sep)).size,
    "Run node scripts/comic-previews.js to prepare lightweight covers",
  );
}
const comicCast = {
  "garden-geyser": ["Aaron", "aaron"],
  "duck-on-the-loose": ["Matthew", "matthew"],
  "the-big-freeze": ["Geo", "geo"],
  "extra-time": ["James", "james"],
  "the-midnight-drip": ["Matthew", "matthew"],
  "one-vital-call": ["James", "james"],
};
const allPanels = new Set();
for (const route of issues) {
  assert.ok(library.includes('href="' + route + '"'), "No cover for " + route);
  const html = pageOutput(route.slice(1));
  const panels = html.match(/<ol\b[^>]*>([\s\S]*?)<\/ol>/)?.[1] ?? "";
  const scenePaths = [
    ...panels.matchAll(/src="(\/geo\/comics\/[^"]+\.webp)"/g),
  ].map((match) => match[1]);
  assert.equal(scenePaths.length, 4, "Expected four scenes in " + route);
  for (const [index, src] of scenePaths.entries()) {
    assert.ok(!src.includes("/covers/"), "Reader must use full panels");
    assert.ok(
      src.endsWith("-" + (index + 1) + ".webp"),
      "Unexpected panel order on " + route,
    );
    assert.ok(
      !allPanels.has(src) &&
        fs.existsSync(path.join(__dirname, "..", "public", src)),
      "Repeated or missing scene " + src,
    );
    allPanels.add(src);
  }
  assert.match(panels, /src="\/geo\/crew\//);
  assert.doesNotMatch(panels, /Maya|Sophia|mia_normal|sophia_normal/);
  const [hero, portrait] = comicCast[route.split("/").pop()];
  assert.ok(
    html.includes("Meet " + hero) || html.includes("Meet <!-- -->" + hero),
    "Incorrect profile on " + route,
  );
  for (const [, pose] of html.matchAll(/src="\/geo\/crew\/(\w+)\.webp"/g)) {
    assert.ok(
      pose === portrait + "_hero" || pose === portrait + "_normal",
      "Incorrect portrait on " + route,
    );
  }
  assert.match(html, /Read as text/);
  assert.match(html, /href="\/comics"/);
}
assert.match(pageOutput("comics/one-vital-call"), /href="tel:0800111999"/);
for (const page of ["about", "index"]) {
  const feature =
    pageOutput(page).match(
      /<section [^>]*id="home-story"[^>]*>([\s\S]*?)<\/section>/,
    )?.[1] ?? "";
  assert.match(feature, /href="\/comics"/);
  assert.match(feature, /href="\/comics\//);
}
console.log(
  "Checked " +
    issues.length +
    " comics and " +
    allPanels.size +
    " distinct panels.",
);
const services = pageOutput("services");
const plans = pageOutput("contracts");
const options = new Set(
  [...contact.matchAll(/<option value="([^"]+)"/g)].map((match) => match[1]),
);
for (const key of ["geo-starter", "geo-complete"]) {
  assert.ok(
    plans.includes('href="/contact?service=' + key + '#request"'),
    "Missing plan link for " + key,
  );
}
for (const [page, count] of [
  ["index", 6],
  ["services", 9],
]) {
  const cards = [
    ...pageOutput(page).matchAll(/<a [^>]*class="gg-job"[^>]*>[\s\S]*?<\/a>/g),
  ];
  assert.equal(cards.length, count, "Missing service selections on " + page);
  for (const [card] of cards) {
    const image = card.match(
      /src="(\/geo\/crew\/[a-z]+_(?:hero|normal)\.webp)"/,
    )?.[1];
    assert.ok(
      image && Object.hasOwn(artwork, image.slice(1)),
      "Missing service artwork",
    );
  }
}
for (const [, key] of (services + plans).matchAll(
  /href="\/contact\?service=([^"#]+)#request"/g,
)) {
  assert.ok(options.has(key), "Unavailable request option " + key);
}
assert.ok(options.has("other"), "Missing free-text enquiry");
console.log("Service artwork, request options and cover links passed.");
