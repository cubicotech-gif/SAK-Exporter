"use client";
/** Small client-side pieces: preferences, clock, favourites, recently viewed. */
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, useSyncExternalStore } from "react";
import { CURRENCIES } from "@/lib/currency";

// ---------- cookies ----------
function setCookie(k: string, v: string) {
  document.cookie = `${k}=${encodeURIComponent(v)}; path=/; max-age=${60 * 60 * 24 * 365}; samesite=lax`;
}

export function CurrencySelect({ cur }: { cur: string }) {
  const router = useRouter();
  return (
    <label className="pref">
      <span>Currency</span>
      <select value={cur} onChange={(e) => { setCookie("cur", e.target.value); router.refresh(); }} aria-label="Display currency">
        {Object.keys(CURRENCIES).map((c) => <option key={c}>{c}</option>)}
      </select>
    </label>
  );
}

export function ShipTo({ dests, country, port, compact = false }: { dests: { country: string; port: string }[]; country?: string; port?: string; compact?: boolean }) {
  const router = useRouter();
  const countries = [...new Set(dests.map((d) => d.country))].sort();
  const ports = dests.filter((d) => d.country === country).map((d) => d.port);
  const save = (c: string, p: string) => { setCookie("dest", c ? `${c}|${p}` : ""); router.refresh(); };
  return (
    <div className={`shipto ${compact ? "compact" : ""}`}>
      <label className="pref">
        <span>Ship to</span>
        <select value={country ?? ""} onChange={(e) => { const c = e.target.value; save(c, dests.find((d) => d.country === c)?.port ?? ""); }} aria-label="Destination country">
          <option value="">Select country</option>
          {countries.map((c) => <option key={c}>{c}</option>)}
        </select>
      </label>
      {country && ports.length > 1 && (
        <label className="pref">
          <span>Port</span>
          <select value={port ?? ""} onChange={(e) => save(country, e.target.value)} aria-label="Destination port">
            {ports.map((p) => <option key={p}>{p}</option>)}
          </select>
        </label>
      )}
    </div>
  );
}

export function Clock({ tz = "Asia/Shanghai", label = "Shanghai" }: { tz?: string; label?: string }) {
  const [t, setT] = useState<string>("");
  useEffect(() => {
    const f = () => setT(new Date().toLocaleTimeString("en-GB", { timeZone: tz, hour: "2-digit", minute: "2-digit" }));
    f();
    const id = setInterval(f, 30000);
    return () => clearInterval(id);
  }, [tz]);
  return <span suppressHydrationWarning>{label} time: <b>{t || "--:--"}</b></span>;
}

// ---------- favourites & recently viewed (stored in the browser) ----------
const listeners = new Set<() => void>();
function read(key: string): string[] {
  if (typeof window === "undefined") return [];
  try { return JSON.parse(localStorage.getItem(key) || "[]"); } catch { return []; }
}
function write(key: string, v: string[]) {
  localStorage.setItem(key, JSON.stringify(v));
  cache.delete(key);
  listeners.forEach((l) => l());
}
const cache = new Map<string, string[]>();
function useList(key: string): string[] {
  return useSyncExternalStore(
    (cb) => { listeners.add(cb); const s = (e: StorageEvent) => { if (e.key === key) { cache.delete(key); cb(); } }; window.addEventListener("storage", s); return () => { listeners.delete(cb); window.removeEventListener("storage", s); }; },
    () => { if (!cache.has(key)) cache.set(key, read(key)); return cache.get(key)!; },
    () => EMPTY,
  );
}
const EMPTY: string[] = [];

export function FavButton({ slug, label = false }: { slug: string; label?: boolean }) {
  const favs = useList("sak_favs");
  const on = favs.includes(slug);
  return (
    <button
      type="button"
      className={`fav ${on ? "on" : ""} ${label ? "labelled" : ""}`}
      aria-pressed={on}
      aria-label={on ? "Remove from favourites" : "Add to favourites"}
      onClick={(e) => { e.preventDefault(); e.stopPropagation(); write("sak_favs", on ? favs.filter((x) => x !== slug) : [slug, ...favs].slice(0, 100)); }}
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill={on ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden="true"><path d="M12 20s-7-4.4-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.6-7 10-7 10z" /></svg>
      {label && <span>{on ? "Saved" : "Save"}</span>}
    </button>
  );
}

export function FavCount() {
  const n = useList("sak_favs").length;
  return n ? <span className="count">{n}</span> : null;
}

export function TrackView({ slug }: { slug: string }) {
  useEffect(() => {
    const cur = read("sak_recent").filter((x) => x !== slug);
    write("sak_recent", [slug, ...cur].slice(0, 12));
  }, [slug]);
  return null;
}

export interface Mini { slug: string; title: string; img?: string; price: string; id: string }

export function SavedList({ items, kind, empty, title }: { items: Mini[]; kind: "favs" | "recent"; empty?: React.ReactNode; title?: string }) {
  const slugs = useList(kind === "favs" ? "sak_favs" : "sak_recent");
  const list = slugs.map((s) => items.find((i) => i.slug === s)).filter(Boolean) as Mini[];
  if (!list.length) return <>{empty ?? null}</>;
  return (
    <>
      {title && <h2 className="strip-title">{title}</h2>}
      <div className={kind === "recent" ? "recent" : "cards"}>
        {list.map((m) => (
          <Link key={m.slug} href={`/inventory/${m.slug}`} className="mini">
            <div className="ph">{m.img ? <img src={m.img} alt="" loading="lazy" /> : null}{kind === "favs" && <FavButton slug={m.slug} />}</div>
            <div><span className="sid">{m.id}</span><b>{m.title}</b><span className="pr">{m.price}</span></div>
          </Link>
        ))}
      </div>
      {kind === "favs" && <p style={{ marginTop: 18 }}><button className="btn ghost sm" onClick={() => write("sak_favs", [])}>Clear favourites</button></p>}
    </>
  );
}

export function ShareButtons({ title, url }: { title: string; url: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="share">
      <a className="chip-btn" href={`https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}`} target="_blank" rel="noopener">Share on WhatsApp</a>
      <button className="chip-btn" type="button" onClick={() => { navigator.clipboard?.writeText(url); setCopied(true); setTimeout(() => setCopied(false), 1800); }}>{copied ? "Link copied ✓" : "Copy link"}</button>
      <button className="chip-btn" type="button" onClick={() => window.print()}>Print</button>
    </div>
  );
}
