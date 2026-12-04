"use client";
import Link from "next/link";

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="wrap lost">
      <div className="code">!</div>
      <span className="label o">Rough seas</span>
      <h1 style={{ fontSize: "2rem", marginTop: 12 }}>Something went wrong loading this page</h1>
      <p className="muted">Please try again. If it keeps happening, contact us on WhatsApp or email.</p>
      <div style={{ display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap" }}>
        <button className="btn" onClick={() => reset()}>Try again</button>
        <Link href="/" className="btn ghost">Home</Link>
      </div>
    </div>
  );
}
