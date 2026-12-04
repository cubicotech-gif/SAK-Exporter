import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap lost">
      <div className="code">404</div>
      <span className="label o">Lost at sea</span>
      <h1 style={{ fontSize: "2rem", marginTop: 12 }}>This page didn&apos;t make the voyage</h1>
      <p className="muted">It doesn&apos;t exist, or the machine has been removed from the inventory.</p>
      <div style={{ display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap" }}>
        <Link href="/inventory" className="btn">Browse inventory</Link>
        <Link href="/" className="btn ghost">Home</Link>
      </div>
    </div>
  );
}
