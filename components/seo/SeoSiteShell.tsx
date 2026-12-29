import { ReactNode } from "react";
import HeaderTwo from "@/components/layout/header/HeaderTwo";
import FooterTwo from "@/components/layout/footer/FooterTwo";

export default function SeoSiteShell({
  children,
  job,
}: {
  children: ReactNode;
  job?: string;
}) {
  return (
    <>
      <HeaderTwo job={job} />
      {children}
      <FooterTwo />
    </>
  );
}
