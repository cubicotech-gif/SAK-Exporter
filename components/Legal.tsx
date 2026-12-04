import { getSettings } from "@/lib/db";
import LegalNav from "./LegalNav";

export default async function Legal({ title, children }: { title: string; children: React.ReactNode }) {
  const s = await getSettings();
  return (
    <>
      <div className="page-head"><div className="wrap">
        <span className="eyebrow dark"><span className="dot" />Legal</span>
        <h1>{title}</h1>
        <p className="small">Last updated: 4 November 2026 · {s.company}</p>
      </div></div>
      <section className="block"><div className="wrap legal-grid">
        <LegalNav />
        <div className="prose" style={{ maxWidth: 760 }}>{children}</div>
      </div></section>
    </>
  );
}
