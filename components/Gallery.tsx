"use client";
import { thumb } from "@/lib/images";
import { useState } from "react";

export default function Gallery({ images, alt }: { images: string[]; alt: string }) {
  const [i, setI] = useState(0);
  if (!images.length) return <div className="gal-main empty-ph">No photos yet — ask us for a video walk-around</div>;
  const go = (d: number) => setI((x) => (x + d + images.length) % images.length);
  return (
    <div className="gallery">
      <div className="gal-main">
        <img src={images[i]} alt={`${alt} — photo ${i + 1}`} />
        {images.length > 1 && (
          <>
            <button type="button" className="gal-nav prev" onClick={() => go(-1)} aria-label="Previous photo">‹</button>
            <button type="button" className="gal-nav next" onClick={() => go(1)} aria-label="Next photo">›</button>
          </>
        )}
        <span className="gal-count">{i + 1} / {images.length}</span>
      </div>
      {images.length > 1 && (
        <div className="thumbs">
          {images.map((src, n) => (
            <button key={src + n} type="button" className={n === i ? "on" : ""} onClick={() => setI(n)} aria-label={`Show photo ${n + 1}`} aria-pressed={n === i}>
              <img src={thumb(src, 250)} alt="" loading="lazy" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
