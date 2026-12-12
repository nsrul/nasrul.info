import type { Metadata } from "next";
import { Shell } from "@/components/shell";
import { aboutPhotos, education, experience, interests } from "@/lib/content";

export const metadata: Metadata = { title: "About | Nasrul Huda" };

function Icon({ d }: { d: string }) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
      <path d={d} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const icons = [
  "M5 20h14v-2a6 6 0 0 0-6-6H9a4 4 0 0 0-4 4v4Zm7-10a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z",
  "M6 8h10a3 3 0 0 1 0 6H8M8 8V6h6v2M8 14v4h5",
  "M4 16c3-6 5-8 8-8s5 2 8 8M8 16h.01M12 16h.01M16 16h.01",
  "M7 7h10l-1 12H8L7 7Zm2 0 1-3h4l1 3",
];

export default function AboutPage() {
  return (
    <Shell>
      <section className="lede about-lede">
        <div className="lede-narrow">
          <p className="drop">I’m Nasrul Huda, an AI/ML engineer in Hamburg.</p>
        </div>
      </section>
      <section className="about-block">
        <div className="about-grid">
          <div className="bio">
            <p>
              I’m an AI/ML Engineer. I live in Hamburg, Germany. Currently, I work at <a href="https://pharos-labs.com">Pharos Labs</a> and am pursuing a Master’s in Data Science and AI at <a href="https://www.uni-hamburg.de/">Universität Hamburg</a>.
            </p>
            <p>
              Alongside my studies, I&apos;ve also worked as a Research Assistant at the university. Previously, I was an AI Engineer at <a href="https://syntwin.ai">SynTwin</a>.
            </p>
            <ul>
              {interests.map((item, index) => (
                <li key={item}>
                  <Icon d={icons[index]} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p>
              Find me on <a href="https://www.linkedin.com/in/nasrul-hudaa/">LinkedIn</a>, <a href="https://github.com/nsrul">GitHub</a>, or <a href="https://x.com/nnasrrull">X</a>. You can also <a href="https://resume.nasrul.info">view my résumé</a> or <a href="mailto:hi@nasrul.info">get in touch</a>.
            </p>
          </div>
          <div className="timeline">
            <h2>Experience</h2>
            {experience.map(([role, when]) => (
              <div className="role" key={role}>
                <span>{role}</span>
                <span className="when">{when}</span>
              </div>
            ))}
            <h2>Education</h2>
            {education.map(([role, when]) => (
              <div className="role" key={role}>
                <span>{role}</span>
                <span className="when">{when}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="photo-row">
        {aboutPhotos.map((src) => (
          <img key={src} src={src} alt="" />
        ))}
      </section>
    </Shell>
  );
}
