import Link from "next/link";
import type { ComponentProps } from "react";

// Loading every visible route at once can exhaust the request budget before
// the visitor clicks. Reserve those requests for assets and actual navigation.
export default function SiteLink(props: ComponentProps<typeof Link>) {
  return <Link {...props} prefetch={false} />;
}
