import HeaderTwo from "@/components/layout/header/HeaderTwo";
import FooterTwo from "@/components/layout/footer/FooterTwo";

export default function ComicsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <HeaderTwo />
      <main className="gg-site">{children}</main>
      <FooterTwo />
    </>
  );
}
