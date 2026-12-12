"use client";

import Link from "next/link";
import { useState } from "react";
import { useSite } from "./providers";

const links = [
  { href: "/v2#projects", label: "Projects" },
  { href: "/writing", label: "Writing" },
  { href: "/open-source", label: "Open source" },
  { href: "/photos", label: "Photography" },
  { href: "/meeting", label: "Book a meeting" },
];

export function V2Header() {
  const { mono, toggleMono, night, toggleNight } = useSite();
  const [open, setOpen] = useState(false);
  return (
    <header className="v2-head">
      <div className="v2-top">
        <Link href="/v2" aria-label="Homepage">
          <p className="brand">
            Nasrul Huda<em>AI/ML Engineer</em>
          </p>
        </Link>
        <div className="v2-controls">
          <button type="button" aria-pressed={mono} onClick={toggleMono}>
            [mono]
          </button>
          <button type="button" aria-pressed={night} onClick={toggleNight}>
            [{night ? "day" : "night"}]
          </button>
          <button type="button" aria-haspopup="dialog" aria-expanded={open} onClick={() => setOpen((value) => !value)}>
            connect ↗
          </button>
          {open ? (
            <div className="connect" role="dialog" aria-label="Contact">
              <a href="mailto:hi@nasrul.info">Email</a>
              <a href="https://github.com/nsrul">GitHub</a>
              <a href="https://www.linkedin.com/in/nasrul-hudaa/">LinkedIn</a>
              <a href="https://x.com/nnasrrull">X</a>
              <a href="https://resume.nasrul.info">Résumé</a>
            </div>
          ) : null}
        </div>
      </div>
      <nav aria-label="Site">
        <ul className="v2-nav">
          {links.map((item) => (
            <li key={item.href}>
              <Link href={item.href}>
                <span className="dot" aria-hidden="true" />
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
