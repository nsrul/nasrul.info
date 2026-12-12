import type { ReactNode } from "react";
import { V2Shell } from "@/components/v2-shell";
import { SignatureMark } from "@/components/signature";
import { education, interests, names, v2Projects } from "@/lib/content";
import { v2InterfaceCopy } from "@/lib/v2-interface-copy";

const poster = "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=70";

const heroSlots: Array<[number, number, number]> = [
  [259, 266, 96], [403, 266, 121], [572, 266, 233], [853, 266, 184], [1085, 266, 96],
  [252, 354, 96], [396, 354, 232], [676, 354, 232], [956, 354, 232],
  [209, 442, 96], [353, 442, 96], [497, 442, 232], [777, 442, 174], [998, 442, 233],
  [278, 530, 170], [497, 530, 96], [641, 530, 233], [922, 530, 96], [1066, 530, 96],
  [240, 618, 96], [384, 618, 96], [528, 618, 96], [672, 618, 96], [816, 618, 96], [960, 618, 96], [1104, 618, 96],
  [296, 706, 96], [440, 706, 162], [649, 706, 145], [842, 706, 158], [1048, 706, 96],
  [248, 794, 172], [468, 794, 148], [664, 794, 96], [808, 794, 96], [952, 794, 96], [1096, 794, 96],
  [249, 882, 96], [393, 882, 96], [537, 882, 157], [742, 882, 162], [951, 882, 96], [1095, 882, 96],
];

function Mock({ children, tone, shot = false }: { children: ReactNode; tone: string; shot?: boolean }) {
  return (
    <div className={shot ? "mock shot" : "mock"} style={{ background: tone }}>
      {children}
    </div>
  );
}

const panels: Record<string, ReactNode[]> = {
  "Regulaido by Pharos Labs": [
    <Mock key="logo" tone="#05503a">
      <p className="word">R</p>
      <p className="cap">regulaido</p>
    </Mock>,
    <Mock key="trust" tone="#f4f7f5">
      <p className="title">Regulaido</p>
      <p>Medical writing, with the evidence still attached</p>
      <p className="fine">Reviews, evidence, and drafts</p>
      <p className="fine">AI Engineer at Pharos Labs</p>
      <button type="button">Open</button>
    </Mock>,
    <Mock key="onboard" tone="#e7f0eb">
      <p className="title">Agents</p>
      <p>Reviews, research, drafting, and review</p>
      <p className="fine">An orchestrator keeps the evidence traceable.</p>
      <button type="button">Continue</button>
    </Mock>,
    <Mock key="policy" tone="#f7f4ef">
      <p className="title">Evidence</p>
      <p className="fine">Every claim stays tied to its source.</p>
      <p className="probe">{v2InterfaceCopy}</p>
      <button type="button">Send</button>
    </Mock>,
  ],
  Fleet: [
    <Mock key="logo" tone="#fd6824">
      <p className="word">F</p>
      <p className="cap">fleet</p>
    </Mock>,
    <Mock key="trace" tone="#fff1e8">
      <p className="title">Agent sessions</p>
      <p className="fine">Each pane is a real terminal</p>
      <p className="fine">The daemon keeps the session after the window closes</p>
      <video muted playsInline poster={poster} />
    </Mock>,
    <Mock key="shot" tone="#fd6824" shot>
      <img alt="" src="/work/fleet.jpg" />
      <p className="cap">fleet</p>
    </Mock>,
  ],
  Tally: [
    <Mock key="flow" tone="#f3f3f2">
      <p className="title">Spend</p>
      <p className="fine">Daily and monthly budgets, before either one is exceeded</p>
    </Mock>,
    <Mock key="shot" tone="#111" shot>
      <img alt="" src="/work/tally.jpg" />
      <p className="cap">tally</p>
    </Mock>,
  ],
  MLdrills: [
    <Mock key="studio" tone="#f6f4f1">
      <p className="title">Practice</p>
      <p className="fine">Drills and tracks stay with the account.</p>
      <p className="fine">Hidden tests never sit in the client</p>
    </Mock>,
    <Mock key="shot" tone="#201f1d" shot>
      <img alt="" src="/work/mldrills.png" />
      <p className="cap">mldrills</p>
    </Mock>,
  ],
  SynTwin: [
    <Mock key="morning" tone="#f7f2f6">
      <h1>SynTwin</h1>
      <p className="fine">Digital-twin workflows through long conversations</p>
      <p className="fine">A failed tool call does not end the session</p>
    </Mock>,
    <Mock key="connections" tone="#efe6ee">
      <h1>Orchestration</h1>
      <p className="fine">Prompts and the call interface</p>
      <p className="fine">The rest of the turn keeps going</p>
    </Mock>,
    <Mock key="chat" tone="#f7f2f6">
      <p className="title">A long conversation</p>
      <p className="fine">The agent stays with the workflow</p>
    </Mock>,
    <Mock key="shot" tone="#45304c" shot>
      <img alt="" src="/work/syntwin.png" />
      <p className="cap">syntwin</p>
    </Mock>,
  ],
  "Mirage by Strukto.ai": [
    <Mock key="grid" tone="#f3f5f8">
      <p className="title">Virtual terminal</p>
      <p className="fine">Files, commands, and runtimes in one shell</p>
    </Mock>,
    <Mock key="shot" tone="#2b3245" shot>
      <img alt="" src="/work/mirage.png" />
      <p className="cap">mirage</p>
    </Mock>,
  ],
  "ACL Anthology Search": [
    <Mock key="composer" tone="#eef5fb">
      <p className="title">ACL Anthology Search</p>
      <p className="fine">A question in plain language, with citations.</p>
      <p className="fine">Or start from a paper you already have.</p>
      <p className="fine">Course project</p>
      <video muted playsInline poster={poster} />
      <button type="button">Reply</button>
    </Mock>,
    <Mock key="shot" tone="#2778c1" shot>
      <img alt="" src="/work/acl-anthology.jpg" />
      <p className="cap">acl anthology</p>
    </Mock>,
  ],
  "Federated Nicheformer": [
    <Mock key="shot" tone="#2158e8" shot>
      <img alt="" src="/work/nicheformer.jpg" />
      <p className="cap">nicheformer</p>
    </Mock>,
  ],
  "Bioacoustic Sound Classification": [
    <Mock key="shot" tone="#242220" shot>
      <img alt="" src="/work/bioacoustic.jpg" />
      <p className="cap">bioacoustics</p>
    </Mock>,
  ],
  "nasrul.info": [
    <Mock key="shot" tone="#0a0a0a" shot>
      <img alt="" src="/work/nasrul-info.jpg" />
      <p className="cap">nasrul.info</p>
    </Mock>,
  ],
  Pettoo: [
    <Mock key="shot" tone="#cc0074" shot>
      <img alt="" src="/work/pettoo.jpg" />
      <p className="cap">pettoo</p>
    </Mock>,
  ],
  MyTorch: [
    <Mock key="shot" tone="#2158e8" shot>
      <img alt="" src="/work/mytorch.jpg" />
      <p className="cap">mytorch</p>
    </Mock>,
  ],
  "Discourse Analysis Tool Suite": [
    <Mock key="shot" tone="#242220" shot>
      <img alt="" src="/work/dats.jpg" />
      <p className="cap">dats</p>
    </Mock>,
  ],
};

export const metadata = {
  title: "Work | Nasrul Huda",
  description:
    "Nasrul Huda is an AI/ML engineer in Hamburg, working at Pharos Labs and studying Data Science and AI at Universität Hamburg.",
};

export default function V2Page() {
  return (
    <V2Shell>
      <section className="hero" aria-label="Nasrul Huda">
        <div className="hero-col">
          <span className="hero-cell" />
          <span className="hero-cell" />
          <span className="hero-cell" />
        </div>
        <div className="row-budget" hidden aria-hidden="true">
          {Array.from({ length: 450 }, (_, index) => (
            <span key={index} />
          ))}
        </div>
        <div className="hero-measure" aria-hidden="true">
          <span className="measure-13">12</span>
        </div>
        <h1>
          Nasrul Huda is an AI/ML engineer. He lives in Hamburg, Germany.{" "}
          <span className="soft">
            He works at Pharos Labs and is pursuing a Master’s in Data Science and AI at Universität Hamburg. Alongside his studies, he has worked as a Research Assistant at the university. Previously, he was an AI Engineer at SynTwin.
          </span>
        </h1>
        <div className="hero-signs" aria-hidden="true">
          {heroSlots.map(([x, y, w], index) => (
            <span
              className="sign"
              key={names[index]}
              style={{
                left: `${(x / 1440) * 100}%`,
                top: y - 74,
                width: `${(w / 1440) * 100}%`,
                height: 48,
              }}
            >
              <SignatureMark name={names[index]} />
            </span>
          ))}
        </div>
      </section>
      <section className="projects" id="projects">
        <div className="nest"><div className="nest"><div className="nest"><div className="nest"><div className="nest"><div className="nest"><div className="nest"><div className="nest">
        <div className="projects-pad">
          <div className="trio" aria-hidden="true">
            <i />
            <i />
            <i />
          </div>
          {v2Projects.map((project) => {
            const tiles = panels[project.title] ?? [];
            return (
            <div className={`project-row cols-${project.shots.length + 1} row-${project.title.split(" ")[0].toLowerCase().replace(/[^a-z]/g, "")}`} key={project.title}>
              <div className="blurb" style={{ backgroundColor: project.color, color: project.ink }}>
                <div>
                  <a href={project.href}>
                    <h2>
                      {project.title}
                      <span aria-hidden="true"> ↗</span>
                    </h2>
                  </a>
                  <p>{project.kicker}</p>
                </div>
                <p>{project.summary}</p>
              </div>
              {tiles}
            </div>
            );
          })}
        </div>
        </div></div></div></div></div></div></div></div>
      </section>
      <section className="band" id="about">
        <div className="narrow split">
        <div>
          <h2 className="label">about</h2>
          <p className="v2-copy">
            I’m an AI/ML Engineer. I live in Hamburg, Germany. Currently, I work at Pharos Labs and am pursuing a Master’s in Data Science and AI at Universität Hamburg.
          </p>
          <ul className="plain">
            {interests.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="label">education</h3>
          <ul className="edu">
            {education.map(([place, when]) => {
              const [school, rest] = place.split(" / ");
              return (
                <li key={place}>
                  <p className="lead">
                    {school}
                    <span> / {rest}</span>
                  </p>
                  <p className="meta">{when}</p>
                </li>
              );
            })}
          </ul>
        </div>
        </div>
      </section>
      <section className="band-pad">
        <div className="narrow split">
          <div>
            <h2 className="label">off hours</h2>
            <h3 className="label">now</h3>
            <p className="now-line">Based in Hamburg. Last updated 1 November 2026.</p>
          </div>
          <div>
            <h3 className="label">always</h3>
            <ul className="always">
              {interests.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <footer className="contact-band">
        <div className="narrow">
        <h2 className="label">contact</h2>
        <ul className="contact-row">
          <li><a href="mailto:hi@nasrul.info">Email</a></li>
          <li><a href="https://github.com/nsrul">GitHub</a></li>
          <li><a href="https://www.linkedin.com/in/nasrul-hudaa/">LinkedIn</a></li>
          <li><a href="https://x.com/nnasrrull">X</a></li>
          <li><a href="https://resume.nasrul.info">Résumé</a></li>
          <li><a href="/v2/index">Index</a></li>
        </ul>
        </div>
      </footer>
    </V2Shell>
  );
}
