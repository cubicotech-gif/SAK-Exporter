import { getSettings, listProducts } from "@/lib/db";
import { isNew } from "@/lib/catalog";
import { prefs } from "@/lib/prefs";
import { Footer, Header } from "@/components/SiteChrome";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const [s, products, pf] = await Promise.all([getSettings(), listProducts(), prefs()]);
  const live = products.filter((p) => p.status !== "sold");
  return (
    <>
      <Header s={s} stats={{ total: live.length, week: live.filter((p) => isNew(p)).length }} cur={pf.cur} country={pf.country} port={pf.port} />
      <main>{children}</main>
      <Footer s={s} />
    </>
  );
}
