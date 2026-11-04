import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap" style={{ padding: "100px 20px", textAlign: "center" }}>
      <h1>Page not found</h1>
      <p className="muted">That page doesn&apos;t exist or the machine has been removed.</p>
      <Link href="/inventory" className="btn">Browse inventory</Link>
    </div>
  );
}
