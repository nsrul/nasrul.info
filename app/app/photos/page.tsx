"use client";

import { useState } from "react";
import { Shell } from "@/components/shell";
import { gallery } from "@/lib/content";

export default function PhotosPage() {
  const [open, setOpen] = useState<string | null>(null);
  return (
    <Shell>
      <section className="lede">
        <div className="lede-narrow">
          <p className="drop">A small set of photographs: a skylight, a cloak, a lantern, a courtyard, and a museum hall.</p>
        </div>
      </section>
      <section className="collage" aria-label="Photographs">
        {gallery.map((photo, index) => {
          const left = ((40 + index * 225) / 1416) * 100;
          const width = (185 / 1416) * 100;
          return (
            <button
              key={photo.src}
              className="tile"
              style={{ left: `${left}%`, width: `${width}%`, top: 80 }}
              onClick={() => setOpen(photo.src)}
              aria-label={photo.title}
            >
              <img src={photo.src} alt={photo.alt} />
              <span className="cap">{photo.title}</span>
            </button>
          );
        })}
      </section>
      {open ? (
        <div className="lightbox" role="dialog" aria-label="Photo" onClick={() => setOpen(null)}>
          <img src={open} alt="" />
        </div>
      ) : null}
    </Shell>
  );
}
