import Image from "next/image";
import Link from "@/components/site/SiteLink";

export default function Brand() {
  return (
    <Link href="/" className="gg-brand" aria-label="Geo Gas Services home">
      <span className="gg-mark">
        <Image src="/img/geologowhite.png" width={120} height={50} alt="" />
      </span>
      <span>
        Geo Gas <small>Services</small>
      </span>
    </Link>
  );
}
