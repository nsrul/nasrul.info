"use client";

import { useState, type PointerEvent, type FocusEvent, type ComponentType } from "react";
import { SOFT, Ink } from "./ink";
import { GitHubMark, LinkedInMark, XMark } from "./marks";

const bio = [
  "I’m an AI/ML engineer in Hamburg. I work at",
  "Pharos Labs, and I’m studying for a Master’s",
  "in Data Science and AI at Universität Hamburg.",
].join("\n");

type Entry = { title: string; line: string; href: string };

const work: Entry[] = [
  {
    title: "Regulaido",
    href: "https://pharos-labs.com/regulaido",
    line: "Medical writing agents at Pharos Labs.",
  },
  {
    title: "SynTwin",
    href: "https://syntwin.ai",
    line: "Digital twin agents. I worked here before.",
  },
  {
    title: "Research Assistant",
    href: "https://www.uni-hamburg.de/",
    line: "Universität Hamburg, alongside my studies.",
  },
];

const projects: Entry[] = [
  {
    title: "Fleet",
    href: "https://github.com/nsrul/fleet",
    line: "Coding agents, side by side, on the Mac.",
  },
  {
    title: "Tally",
    href: "https://github.com/nsrul/tally",
    line: "LLM spend and quotas, in the menu bar.",
  },
  {
    title: "MLdrills",
    href: "https://mldrills.com",
    line: "Machine-learning practice in the browser.",
  },
  {
    title: "Mirage",
    href: "https://github.com/strukto-ai/mirage",
    line: "A virtual terminal for AI agents. I added Nextcloud.",
  },
  {
    title: "ACL Anthology Search",
    href: "https://acla.nasrul.info",
    line: "Papers by meaning, with citations.",
  },
  {
    title: "Federated Nicheformer",
    href: "https://github.com/nsrul/ft-nicheformer",
    line: "Genomics fine-tuning, without moving the data.",
  },
  {
    title: "Bioacoustic Sound Classification",
    href: "https://github.com/nsrul/prototypical-networks-bioacoustics",
    line: "Animal calls from a handful of labelled clips.",
  },
  {
    title: "nasrul.info",
    href: "https://2025.nasrul.info",
    line: "The 2025 site.",
  },
  {
    title: "Pettoo",
    href: "https://pettoo.de",
    line: "Services, bookings, and products for pet owners.",
  },
  {
    title: "MyTorch",
    href: "https://github.com/nsrul/mytorch",
    line: "A small deep-learning library, close to PyTorch.",
  },
  {
    title: "Discourse Analysis Tool Suite",
    href: "https://dats.science",
    line: "Research tools for large text collections.",
  },
];

const socials: { name: string; href: string; Mark: ComponentType }[] = [
  { name: "LinkedIn", href: "https://www.linkedin.com/in/nasrul-hudaa/", Mark: LinkedInMark },
  { name: "GitHub", href: "https://github.com/nsrul", Mark: GitHubMark },
  { name: "X", href: "https://x.com/nnasrrull", Mark: XMark },
];

const contacts = [
  { text: "hi@nasrul.info", href: "mailto:hi@nasrul.info" },
  { text: "Résumé", href: "https://resume.nasrul.info" },
];

export function Letter() {
  const [hover, setHover] = useState<string | null>(null);
  const [focus, setFocus] = useState<string | null>(null);
  const dim = Boolean(hover || focus);

  function rowFrom(target: EventTarget | null) {
    if (!(target instanceof Element)) return null;
    return target.closest<HTMLElement>(".works li")?.dataset.row ?? null;
  }

  function onPointerOver(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType === "touch") return;
    const row = rowFrom(event.target);
    if (row) {
      setHover(row);
      return;
    }
    if (event.target instanceof Element && event.target.closest(".works")) return;
    setHover(null);
  }

  function onFocus(event: FocusEvent<HTMLDivElement>) {
    setFocus(rowFrom(event.target));
  }

  function onBlur(event: FocusEvent<HTMLDivElement>) {
    setFocus(rowFrom(event.relatedTarget));
  }

  return (
    <main className="letter">
      <div
        className="letter-sheet"
        onPointerOver={onPointerOver}
        onPointerLeave={() => setHover(null)}
        onFocus={onFocus}
        onBlur={onBlur}
      >
        <header className="mast">
          <h1>
            <span className="sr-only">Nasrul Huda</span>
            <Ink text="Nasrul Huda" rem={2.4} sign animate speed={2} seed="name" />
          </h1>
          <nav className="socials" aria-label="Social">
            {socials.map((item) => (
              <a
                key={item.href}
                className={item.name === "X" ? "social social-x" : "social"}
                href={item.href}
                target="_blank"
                rel="noreferrer"
              >
                <span className="sr-only">{item.name}</span>
                <item.Mark />
              </a>
            ))}
          </nav>
        </header>

        <section className="about" aria-labelledby="about-heading">
          <h2 id="about-heading" className={dim ? "is-dim" : undefined}>
            <span className="sr-only">About</span>
            <Ink text="About" rem={1.45} color={SOFT} seed="About" />
          </h2>
          <p className="bio">
            <span className="sr-only">{bio.replaceAll("\n", " ")}</span>
            <Ink text={bio} rem={1.55} lineHeight={1.4} color={SOFT} seed="bio" />
          </p>
          <nav className="about-links" aria-label="Contact">
            {contacts.map((item) => (
              <InkLink key={item.href} href={item.href} text={item.text} rem={1.5} />
            ))}
          </nav>
        </section>

        <EntryList id="work-heading" label="Work" items={work} hover={hover} focus={focus} dim={dim} />
        <EntryList id="projects-heading" label="Projects" items={projects} hover={hover} focus={focus} dim={dim} />

        <p className="invite">
          <InkLink href="https://cal.com/nasrul-huda/15min" text="Book a 15-minute call" rem={1.7} />
          <span className="sr-only">
            AI and LLM engineering, data prototyping, or technical advisory.
          </span>
          <Ink
            text={"AI and LLM engineering,\ndata prototyping, or technical advisory."}
            rem={1.48}
            color={SOFT}
            lineHeight={1.4}
            seed="invite"
          />
        </p>

        <p className="updated">
          <span className="sr-only">Updated 1 November 2026</span>
          <Ink text="1 November 2026" rem={1.28} color={SOFT} seed="updated" />
        </p>
      </div>
    </main>
  );
}

function EntryList({
  id,
  label,
  items,
  hover,
  focus,
  dim,
}: {
  id: string;
  label: string;
  items: Entry[];
  hover: string | null;
  focus: string | null;
  dim: boolean;
}) {
  return (
    <section className="works" aria-labelledby={id}>
      <h2 id={id} className={dim ? "is-dim" : undefined}>
        <span className="sr-only">{label}</span>
        <Ink text={label} rem={1.45} color={SOFT} seed={label} />
      </h2>
      <ul>
        {items.map((item) => (
          <li
            key={item.title}
            data-row={item.title}
            className={dim && item.title !== hover && item.title !== focus ? "is-dim" : undefined}
          >
            <InkLink href={item.href} text={item.title} rem={1.7} />
            <p>
              <span className="sr-only">{item.line}</span>
              <Ink text={item.line} rem={1.48} color={SOFT} inline seed={item.title} />
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}

function InkLink({ href, text, rem }: { href: string; text: string; rem: number }) {
  const external = href.startsWith("http");

  return (
    <a
      className="ink-link"
      href={href}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
    >
      <span className="sr-only">{text}</span>
      <Ink text={text} rem={rem} strong inline seed={text} />
    </a>
  );
}
