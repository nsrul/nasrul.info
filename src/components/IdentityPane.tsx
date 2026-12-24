import {
  GitHubIcon,
  LinkedInIcon,
  Logo,
  PhoneIcon,
  ResumeIcon,
  XIcon,
} from '@components/LinkIcons';
import { updatedISO } from '@lib/updated';
import { A, portrait } from '@lib/portfolio';
import { Link } from '@tanstack/react-router';
import { useTheme } from 'next-themes';
import { forwardRef, useEffect, useState, type RefObject } from 'react';

function formatUpdated(iso: string) {
  const [year, month, day] = iso.split('-').map(Number);
  if (!year || !month || !day) return null;
  const label = new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(Date.UTC(year, month - 1, day)));
  return {
    iso: `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`,
    label,
  };
}

const updated = formatUpdated(updatedISO);

const scrollKeys = new Set([
  'ArrowDown',
  'ArrowUp',
  'End',
  'Home',
  'PageDown',
  'PageUp',
  ' ',
]);

// Listed top to bottom as they appear in the corner.
export const sections = [
  { id: 'meeting', label: 'Book a meeting', to: '/meeting' },
  { id: 'photography', label: 'Photography', to: '/photography' },
  { id: 'open-source', label: 'Open source', to: '/open-source' },
  { id: 'writing', label: 'Writing', to: '/writing' },
  { id: 'featured', label: 'Featured', to: '/featured' },
  { id: 'about', label: 'About', to: '/' },
] as const;

export type PanelId = (typeof sections)[number]['id'];

export function usePaneKeyboard(paneRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const pane = paneRef.current;
    if (!pane) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.defaultPrevented) return;
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      if (!scrollKeys.has(event.key)) return;
      if (window.matchMedia('(max-width: 900px)').matches) return;
      const target = event.target;
      if (!(target instanceof Element)) return;
      if (target.closest('input, textarea, select, [contenteditable="true"]'))
        return;

      const scroller = target.closest('.pane-b') ?? pane;
      if (!(scroller instanceof HTMLElement)) return;

      const page = scroller.clientHeight * 0.85;
      const top =
        event.key === 'ArrowDown'
          ? 80
          : event.key === 'ArrowUp'
            ? -80
            : event.key === 'PageDown' || event.key === ' '
              ? page
              : event.key === 'PageUp'
                ? -page
                : event.key === 'Home'
                  ? -scroller.scrollTop
                  : scroller.scrollHeight;

      scroller.scrollBy({ top });
      event.preventDefault();
    };

    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [paneRef]);
}

// The section links and the theme control sit in the page's top-right corner.
export const SectionNav = forwardRef<
  HTMLElement,
  { current: PanelId | null }
>(({ current }, ref) => {
  return (
    <nav aria-label="Sections" className="site-nav" ref={ref}>
      <ul>
        {sections.map((section) => (
          <li key={section.id}>
            <Link
              aria-current={current === section.id ? 'page' : undefined}
              data-section={section.id}
              to={section.to}
            >
              {section.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
});
SectionNav.displayName = 'SectionNav';

export function SiteChrome({ current }: { current: PanelId | null }) {
  return (
    <>
      <ThemeSwitch />
      <div className="site-corner">
        <SectionNav current={current} />
      </div>
    </>
  );
}

export function AboutColumn() {
  return (
    <div className="about">
      <div className="about-copy">
        <h1>
          <a href="/">Nasrul Huda</a>
        </h1>
        <p>
          I’m an AI/ML Engineer. I live in Hamburg, Germany. Currently, I work at{' '}
          <A
            href="https://pharos-labs.com"
            icon={<Logo src="/static/images/logos/pharos.png" />}
          >
            Pharos Labs
          </A>{' '}
          and am pursuing a Master’s in Data Science and AI at{' '}
          <A
            href="https://www.uni-hamburg.de/"
            icon={<Logo src="/static/images/logos/uhh.png" />}
          >
            Universität Hamburg
          </A>
          .
        </p>
        <p>
          Alongside my studies, I've also worked as a Research Assistant at the
          university. Previously, I was an AI Engineer at{' '}
          <A
            href="https://syntwin.ai"
            icon={<Logo src="/static/images/logos/syntwin.png" />}
          >
            SynTwin
          </A>
          .
        </p>
        <p>
          Find me on{' '}
          <A
            href="https://www.linkedin.com/in/nasrul-hudaa/"
            icon={<LinkedInIcon />}
          >
            LinkedIn
          </A>
          ,{' '}
          <A href="https://github.com/nsrul" icon={<GitHubIcon />}>
            GitHub
          </A>
          , or{' '}
          <A href="https://x.com/nnasrrull" icon={<XIcon />}>
            X
          </A>
          . You can also{' '}
          <A href="https://resume.nasrul.info" icon={<ResumeIcon />}>
            view my résumé
          </A>{' '}
          or{' '}
          <A href="mailto:hi@nasrul.info" icon={<PhoneIcon />}>
            get in touch
          </A>
          .
        </p>
        {updated ? (
          <p className="pane-meta">
            Updated <time dateTime={updated.iso}>{updated.label}</time>
          </p>
        ) : null}
      </div>
      {portrait ? (
        <img
          alt={portrait.alt}
          className="portrait"
          height={1200}
          src={portrait.src}
          width={1200}
        />
      ) : (
        <div aria-hidden className="portrait" />
      )}
    </div>
  );
}

function ThemeSwitch() {
  const { resolvedTheme, setTheme } = useTheme();
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const dark = ready && resolvedTheme === 'dark';

  return (
    <button
      aria-pressed={dark}
      className="theme-toggle"
      onClick={() => setTheme(dark ? 'light' : 'dark')}
      type="button"
    >
      <span className="sr-only">
        {dark ? 'Switch to light mode' : 'Switch to dark mode'}
      </span>
      {dark ? <SunIcon /> : <MoonIcon />}
    </button>
  );
}

function SunIcon() {
  return (
    <svg aria-hidden viewBox="0 0 16 16">
      <circle
        cx="8"
        cy="8"
        fill="none"
        r="2.4"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <path
        d="M8 1.2v2M8 12.8v2M1.2 8h2M12.8 8h2M3.2 3.2l1.4 1.4M11.4 11.4l1.4 1.4M3.2 12.8l1.4-1.4M11.4 4.6l1.4-1.4"
        fill="none"
        stroke="currentColor"
        strokeLinecap="square"
        strokeWidth="1.4"
      />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg aria-hidden viewBox="0 0 16 16">
      <path
        d="M8.6 1.5a5.2 5.2 0 1 0 5.9 7.6A4.4 4.4 0 0 1 8.6 1.5z"
        fill="none"
        stroke="currentColor"
        strokeLinejoin="miter"
        strokeWidth="1.4"
      />
    </svg>
  );
}
