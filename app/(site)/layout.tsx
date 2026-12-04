import { getSettings } from "@/lib/db";
import { Footer, Header } from "@/components/SiteChrome";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const s = await getSettings();
  return (
    <>
      <Header s={s} />
      <main>{children}</main>
      <Footer s={s} />
    </>
  );
}
