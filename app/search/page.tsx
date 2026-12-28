import SearchField from "@/components/site/SearchField";
import EmergencyNotice from "@/components/site/EmergencyNotice";
import { gasEmergency } from "@/lib/gasEmergency";
import HeaderTwo from "@/components/layout/header/HeaderTwo";
import type { Metadata } from "next";
import Link from "@/components/site/SiteLink";
import StandardPage from "@/components/site/StandardPage";
import { getSiteContent } from "@/lib/siteContent";
import { searchSiteContent } from "@/lib/siteSearch";
import type { SearchResult } from "@/lib/siteSearch";
import { buildPageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const content = await getSiteContent();
  const searchContent = content.searchPage;

  return buildPageMetadata({
    title: searchContent.metaTitle,
    description: searchContent.metaDescription,
    path: "/search",
    noindex: true,
    siteUrl: content.global.siteUrl,
    siteName: content.global.companyName,
  });
}

type SearchParams =
  | Promise<{
      q?: string | string[];
      category?: string | string[];
    }>
  | undefined;

const readSearchInputs = async (
  searchParams: SearchParams,
): Promise<{ query: string; category: string }> => {
  const resolved = searchParams ? await searchParams : undefined;

  const rawQ = resolved?.q;
  const rawCategory = resolved?.category;
  const query = Array.isArray(rawQ) ? (rawQ[0] ?? "") : (rawQ ?? "");
  const category = Array.isArray(rawCategory)
    ? (rawCategory[0] ?? "")
    : (rawCategory ?? "");

  return { query, category };
};

const escapeRegExp = (value: string): string =>
  value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const highlightText = (text: string, query: string) => {
  const terms = Array.from(
    new Set(
      query
        .trim()
        .toLowerCase()
        .split(/\s+/)
        .filter((term) => term.length > 1),
    ),
  );

  if (!terms.length) return text;

  const pattern = new RegExp(`(${terms.map(escapeRegExp).join("|")})`, "ig");
  const parts = text.split(pattern);

  return parts.map((part, index) => {
    const isMatch = terms.some((term) => part.toLowerCase() === term);
    return isMatch ? <mark key={`${part}-${index}`}>{part}</mark> : part;
  });
};

// Preserve the existing filter URLs while combining equivalent result types.
const categoryNames: Record<string, string> = {
  "Service Page": "Services",
  Service: "Services",
  "Location Page": "Areas",
  "Brand Page": "Boiler brands",
  "Part Guide": "Parts",
  "Problem Guide": "Faults",
  "Contracts FAQ": "Home cover",
  Contracts: "Home cover",
};
const categoryName = (value: string) =>
  Object.hasOwn(categoryNames, value) ? categoryNames[value] : value;

const buildCategoryCounts = (results: SearchResult[]) => {
  const counts = new Map<string, number>();
  for (const result of results) {
    counts.set(result.category, (counts.get(result.category) ?? 0) + 1);
  }
  return Array.from(counts.entries()).sort((a, b) => b[1] - a[1]);
};

const page = async ({ searchParams }: { searchParams?: SearchParams }) => {
  const { query: rawQuery, category: rawCategory } =
    await readSearchInputs(searchParams);
  if (gasEmergency(rawQuery)) {
    return (
      <>
        <HeaderTwo />
        <main className="gg-site">
          <section className="gg-wrap gg-section">
            <h1>Gas emergency advice</h1>
            <EmergencyNotice />
            <Link href="/search" className="gg-text">
              Start a new search
            </Link>
          </section>
        </main>
      </>
    );
  }
  const query = rawQuery.trim().slice(0, 100);
  const siteContent = await getSiteContent();
  const searchContent = siteContent.searchPage;
  const allResults = query
    ? (await searchSiteContent(query, siteContent)).map((result) => ({
        ...result,
        category: categoryName(result.category),
      }))
    : [];
  const categoryCounts = buildCategoryCounts(allResults);
  const selectedCategory = categoryName(rawCategory.trim());
  const results =
    query && selectedCategory
      ? allResults.filter((result) => result.category === selectedCategory)
      : allResults;

  return (
    <StandardPage
      pose="james_normal"
      scene="search"
      crumb="Search"
      title="Search"
      accent="Geo Gas"
      text="Find a service, check a price or get help with a boiler fault."
    >
      <section className="site-search section-padding">
        <div className="container">
          <div className="row jc-center">
            <div className="col-xl-10">
              <div className="site-search__panel">
                <label
                  className="site-search__label"
                  htmlFor="site-search-query"
                >
                  What can we help you find?
                </label>
                <SearchField
                  key={query}
                  query={query}
                  placeholder={searchContent.inputPlaceholder}
                />
              </div>

              {!query ? (
                <div className="site-search__empty">
                  <h2>{searchContent.emptyStateTitle}</h2>
                  <div className="site-search__chips">
                    {searchContent.emptySuggestions.map((term) => (
                      <Link
                        key={term}
                        href={`/search?q=${encodeURIComponent(term)}`}
                      >
                        {term}
                      </Link>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="site-search__results">
                  <div className="site-search__results-head">
                    <h2>
                      {results.length} result{results.length === 1 ? "" : "s"}{" "}
                      for <span>{query}</span>
                    </h2>
                  </div>

                  {allResults.length ? (
                    <nav
                      className="site-search__filters"
                      aria-label="Filter results"
                    >
                      <Link
                        href={`/search?q=${encodeURIComponent(query)}`}
                        className={!selectedCategory ? "is-active" : ""}
                        aria-current={!selectedCategory ? "true" : undefined}
                      >
                        All <span>{allResults.length}</span>
                      </Link>
                      {categoryCounts.map(([category, count]) => (
                        <Link
                          key={category}
                          href={`/search?q=${encodeURIComponent(query)}&category=${encodeURIComponent(category)}`}
                          className={
                            selectedCategory === category ? "is-active" : ""
                          }
                          aria-current={
                            selectedCategory === category ? "true" : undefined
                          }
                        >
                          {category} <span>{count}</span>
                        </Link>
                      ))}
                    </nav>
                  ) : null}

                  {results.length ? (
                    <div className="site-search__list">
                      {results.map((result) => (
                        <article key={result.id} className="site-search__item">
                          <div className="site-search__item-meta">
                            <span>{result.category}</span>
                          </div>
                          <h3>
                            <Link href={result.href}>
                              {highlightText(result.title, query)}
                              <span aria-hidden="true"> →</span>
                            </Link>
                          </h3>
                          <p>{highlightText(result.snippet, query)}</p>
                        </article>
                      ))}
                    </div>
                  ) : (
                    <div className="site-search__no-results">
                      <h3>{searchContent.noResultsTitle}</h3>
                      <p>{searchContent.noResultsDescription}</p>
                      <div className="site-search__chips">
                        {searchContent.noResultsSuggestions.map((term) => (
                          <Link
                            key={term}
                            href={`/search?q=${encodeURIComponent(term)}`}
                          >
                            {term}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </StandardPage>
  );
};

export default page;
