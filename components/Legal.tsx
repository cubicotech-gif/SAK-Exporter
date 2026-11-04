import { getSettings } from "@/lib/db";

export default async function Legal({ title, children }: { title: string; children: React.ReactNode }) {
  const s = await getSettings();
  return (
    <>
      <div className="page-head"><div className="wrap narrow"><h1>{title}</h1><p className="muted small" style={{ margin: 0 }}>Last updated: 4 November 2026 · {s.company}</p></div></div>
      <section className="block"><div className="wrap narrow prose">{children}</div></section>
    </>
  );
}
