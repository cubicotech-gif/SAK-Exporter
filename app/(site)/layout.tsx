import { getSettings } from "@/lib/db";
import { Footer, Header } from "@/components/SiteChrome";
import Reveal from "@/components/Reveal";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const s = await getSettings();
  return (
    <>
      <Reveal />
      <Header s={s} />
      <main>{children}</main>
      <Footer s={s} />
    </>
  );
}
