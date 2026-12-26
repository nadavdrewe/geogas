import Link from "@/components/site/SiteLink";
import StandardPage from "@/components/site/StandardPage";

export default function NotFound() {
  return (
    <StandardPage
      pose="matthew_hero"
      scene="search"
      crumb="404"
      title="Page"
      accent="not found"
      text="That link may be out of date. Try one of the links below or search for the service you need."
    >
      <div className="gg-section gg-wrap gg-area">
        <Link href="/">Back to the homepage →</Link>
        <Link href="/services">View all services →</Link>
        <Link href="/pricing">Check prices →</Link>
        <Link href="/search">Search Geo Gas →</Link>
      </div>
    </StandardPage>
  );
}
