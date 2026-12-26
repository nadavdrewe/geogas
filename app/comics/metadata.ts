import { buildPageMetadata } from "@/lib/seo/metadata";
import { getSiteContent } from "@/lib/siteContent";
import { issues, panelArt, issuePath, type Issue } from "@/lib/comics";

export async function comicMetadata(issue?: Issue) {
  const { global } = await getSiteContent();
  const title = issue
    ? issue.title + " | Everyday Heroes #" + issue.number + " | Geo Gas"
    : "Everyday Heroes Comics | Geo Gas Services";
  const meta = buildPageMetadata({
    title,
    description:
      issue?.blurb ??
      "Read the Geo Gas Everyday Heroes comics, from a flying watering can to a midnight mystery in a London attic.",
    path: issue ? issuePath(issue) : "/comics",
    siteName: global.companyName,
    siteUrl: global.siteUrl,
  });
  const art = panelArt(issue ?? issues[0], 1);
  return {
    ...meta,
    openGraph: {
      ...meta.openGraph,
      images: [
        {
          url: art,
          width: 756,
          height: 504,
          alt: (issue ?? issues[0]).panels[0].scene,
        },
      ],
    },
    twitter: { ...meta.twitter, images: [art] },
  };
}
