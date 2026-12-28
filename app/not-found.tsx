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
      text="That link may be out of date. You can still check repair costs, request a visit or search for a service."
    >
      <div className="gg-section gg-wrap gg-area">
        <Link href="/gas-engineer-london">Gas repairs in London →</Link>
        <Link href="/contact">Request an engineer →</Link>
        <Link href="/services">View all services →</Link>
        <Link href="/pricing">Check prices →</Link>
        <Link href="/search">Search Geo Gas →</Link>
      </div>
    </StandardPage>
  );
}
