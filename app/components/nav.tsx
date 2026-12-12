"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSite } from "./providers";

const links = [
  { href: "/writing", key: "W", label: "Writing" },
  { href: "/open-source", key: "O", label: "Open source" },
  { href: "/photos", key: "P", label: "Photography" },
  { href: "/meeting", key: "M", label: "Book a meeting" },
];

function Smiley() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path d="M7.2 12.2a4.8 4.8 0 0 0 9.6 0" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="9.2" cy="9.2" r="0.9" fill="currentColor" />
      <circle cx="14.8" cy="9.2" r="0.9" fill="currentColor" />
    </svg>
  );
}

function Lamp() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M8 4h8l1.2 5.2H6.8L8 4Z" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d="M12 9.2V18M9 20h6" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function Nav() {
  const pathname = usePathname();
  const { night, toggleNight } = useSite();
  const home = pathname === "/";

  return (
    <header className="nav">
      <nav className="nav-bar" aria-label="Primary">
        <Link
          href="/"
          aria-label="Home (H)"
          title="Home (H)"
          aria-current={home ? "page" : undefined}
          aria-keyshortcuts="H"
          className={home ? "chip is-on" : "chip"}
        >
          <Smiley />
        </Link>
        {links.map((item) => {
          const on = pathname === item.href || pathname.startsWith(`${item.href}/`);
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-label={`${item.label} (${item.key})`}
              title={`${item.label} (${item.key})`}
              aria-current={on ? "page" : undefined}
              aria-keyshortcuts={item.key}
              className={on ? "chip is-on" : "chip"}
            >
              <span className="shortcut">[{item.key}]</span>
              <span>{item.label}</span>
            </Link>
          );
        })}
        <button type="button" className="chip" aria-label="Toggle theme" title="Toggle theme" onClick={toggleNight}>
          <Lamp />
          <span className="sr-only">{night ? "Day" : "Night"}</span>
        </button>
      </nav>
    </header>
  );
}
