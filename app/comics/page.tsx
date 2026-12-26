import { Bookshelf } from "@/components/comics/Bookshelf";
import { comicMetadata } from "./metadata";

export function generateMetadata() {
  return comicMetadata();
}

export default function ComicsPage() {
  return <Bookshelf />;
}
