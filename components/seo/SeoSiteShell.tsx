import { ReactNode } from "react";
import HeaderTwo from "@/components/layout/header/HeaderTwo";
import FooterTwo from "@/components/layout/footer/FooterTwo";

export default function SeoSiteShell({ children }: { children: ReactNode }) {
  return (
    <>
      <HeaderTwo />
      {children}
      <FooterTwo />
    </>
  );
}
