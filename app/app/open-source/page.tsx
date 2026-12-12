import type { Metadata } from "next";
import Link from "next/link";
import { Shell } from "@/components/shell";
import { works } from "@/lib/content";

export const metadata: Metadata = { title: "Open Source | Nasrul Huda" };

const openSource = works.filter((work) => work.slug === "mirage" || work.slug === "dats");

export default function OpenSourcePage() {
  return (
    <Shell>
      <section className="lede">
        <div className="lede-narrow">
          <p className="drop">Open source work from Mirage and the Discourse Analysis Tool Suite.</p>
        </div>
      </section>
      <section className="human">
        <div className="work-grid">
          {openSource.map((work) => (
            <Link className="work-card" href={work.external} key={work.slug}>
              <article>
                <div className="shot">
                  <img alt={work.title} src={work.image} />
                </div>
                <div className="copy">
                  <p className="kicker">{work.kicker}</p>
                  <h3>{work.title}</h3>
                  <p>{work.summary}</p>
                </div>
              </article>
            </Link>
          ))}
        </div>
      </section>
    </Shell>
  );
}
