import { names, quote } from "@/lib/content";
import { SignatureMark } from "./signature";

export function Footer({ mono = false }: { mono?: boolean }) {
  return (
    <footer className="site-footer">
      <div className="foot">
        <blockquote className="quote">{quote}</blockquote>
        <div className="guest-meta">
          <span className="count">Last updated 1 November 2026</span>
          <span className="full" title="Hamburg, Germany">
            <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
              <path
                d="M4 16.5c2.5-1 4-4 5-7 1 2 2 3.5 4 4.2M14 8c1.2 2.4 2.2 4 4.5 5.2M8 19h8"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
            Hamburg
          </span>
        </div>
        <div className="signs">
          {names.map((name) => (
            <figure className={mono ? "sign mono" : "sign"} key={name}>
              <SignatureMark name={name} />
            </figure>
          ))}
        </div>
      </div>
    </footer>
  );
}
