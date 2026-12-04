import { thumb } from "@/lib/images";
import type { Metadata } from "next";
import Link from "next/link";
import { listProducts } from "@/lib/db";
import { prefs } from "@/lib/prefs";
import { fmt } from "@/lib/currency";
import { stockId } from "@/lib/catalog";
import { SavedList } from "@/components/client";

export const metadata: Metadata = { title: "Your favourites", robots: { index: false } };

export default async function Favorites() {
  const [all, pf] = await Promise.all([listProducts(), prefs()]);
  const minis = all.map((x) => ({ slug: x.slug, title: x.title, img: thumb(x.images[0], 330), price: fmt(x.price_usd, pf.cur), id: stockId(x) }));
  return (
    <>
      <div className="page-head"><div className="wrap"><span className="eyebrow dark"><span className="dot" />Saved on this device</span><h1>Your favourites</h1><p>Tap the heart on any item to save it here. Favourites are stored in this browser — no account needed.</p></div></div>
      <section className="block tight">
        <div className="wrap">
          <SavedList kind="favs" items={minis} empty={<div className="empty"><h3>No favourites yet</h3><p className="muted">Browse stock and tap the ♡ to save items you like.</p><div style={{ display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap" }}><Link href="/cars" className="btn">Cars &amp; SUVs</Link><Link href="/parts" className="btn ghost">Auto parts</Link><Link href="/machinery" className="btn ghost">Machinery</Link></div></div>} />
          <div style={{ marginTop: 48 }}><SavedList kind="recent" items={minis} title="Recently viewed" /></div>
        </div>
      </section>
    </>
  );
}
