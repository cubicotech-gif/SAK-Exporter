import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap lost">
      <div className="big grad">404</div>
      <h1 style={{ fontSize: "2rem", marginTop: 12 }}>We couldn&apos;t find that page</h1>
      <p className="muted">It doesn&apos;t exist, or the item has been sold and removed.</p>
      <div style={{ display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap" }}>
        <Link href="/inventory" className="btn">Browse all stock</Link>
        <Link href="/parts-finder" className="btn ghost">Find a part</Link>
      </div>
    </div>
  );
}
