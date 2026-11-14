import Eustoma from '@components/Eustoma';
import IdentityPane, {
  SectionNav,
  sections,
  usePaneKeyboard,
  type PanelId,
} from '@components/IdentityPane';
import PhotoViewer from '@components/PhotoViewer';
import ProjectMedia from '@components/ProjectMedia';
import { trackEvent } from '@lib/analytics';
import { photos } from '@lib/photos';
import { contributions, projects, type Project } from '@lib/portfolio';
import { useTheme } from 'next-themes';
import { useEffect, useRef, useState } from 'react';

const CAL_LINK = 'nasrul-huda/15min';
const CAL_NAMESPACE = 'home-meeting';

export default function Portfolio({ panel }: { panel: PanelId }) {
  const paneRef = useRef<HTMLElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const label = sections.find((section) => section.id === panel)?.label;

  usePaneKeyboard(paneRef);

  return (
    <div className="portfolio">
      <IdentityPane />
      <SectionNav current={panel} ref={navRef} />

      <main
        aria-label={label}
        className={panel === 'about' ? 'pane-b pane-canvas' : 'pane-b'}
        ref={paneRef}
      >
        {panel === 'about' ? <Eustoma avoid={navRef} /> : null}
        {panel === 'featured' ? <FeaturedPanel /> : null}
        {panel === 'writing' ? <WritingPanel /> : null}
        {panel === 'open-source' ? <OpenSourcePanel /> : null}
        {panel === 'photography' ? <PhotographyPanel /> : null}
        {panel === 'meeting' ? <MeetingPanel /> : null}
      </main>
    </div>
  );
}

function ProjectMeta({ project }: { project: Project }) {
  return (
    <>
      <time dateTime={project.year}>{project.year}</time>
      {project.role ? (
        <>
          <span aria-hidden="true"> · </span>
          <span>{project.role}</span>
        </>
      ) : null}
    </>
  );
}

function ProjectEntries({ items }: { items: Project[] }) {
  return items.map((project, index) => (
    <article className="entry" key={project.title}>
      <h2>{project.title}</h2>
      <p className="year">
        <ProjectMeta project={project} />
      </p>
      <div className="copy">{project.copy}</div>
      <div className="media">
        <ProjectMedia
          alt={project.alt}
          eager={index === 0}
          poster={project.poster}
          video={project.video}
          webm={project.webm}
        />
      </div>
    </article>
  ));
}

function FeaturedPanel() {
  const leads = projects.filter((project) => project.tier === 'lead');
  const features = projects.filter((project) => project.tier === 'feature');
  const archive = projects.filter(
    (project) => !project.tier || project.tier === 'archive',
  );

  return (
    <div className="broadsheet-board">
      <div className="lead-list">
        <ProjectEntries items={leads} />
      </div>

      {features.length > 0 ? (
        <div className="feature-pair">
          {features.map((project) => (
            <article className="feature-card" key={project.title}>
              <div className="media">
                <ProjectMedia
                  alt={project.alt}
                  poster={project.poster}
                  video={project.video}
                  webm={project.webm}
                />
              </div>
              <p className="entry-meta">
                <ProjectMeta project={project} />
              </p>
              <h2>{project.title}</h2>
              <div className="copy">{project.copy}</div>
            </article>
          ))}
        </div>
      ) : null}

      {archive.length > 0 ? (
        <section aria-label="Earlier and research projects" className="archive-section">
          <div className="broadsheet-grid">
            {archive.map((project) => (
              <article className="brief" key={project.title}>
                <div className="media">
                  <ProjectMedia
                    alt={project.alt}
                    poster={project.poster}
                    video={project.video}
                    webm={project.webm}
                  />
                </div>
                <div className="brief-body">
                  <p className="entry-meta">
                    <ProjectMeta project={project} />
                  </p>
                  <h3>{project.title}</h3>
                  <div className="copy">{project.copy}</div>
                </div>
              </article>
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}

function WritingPanel() {
  return (
    <p className="lede">
      If you&apos;re interested in exploring the articles that inspire me and
      shape my thinking, check out <a href="/resources">Resources</a>.
    </p>
  );
}

function OpenSourcePanel() {
  return (
    <div className="lead-list">
      <ProjectEntries items={contributions} />
    </div>
  );
}

function PhotographyPanel() {
  if (photos.length === 0) {
    return (
      <p className="lede">I haven&apos;t published photographs here yet.</p>
    );
  }
  return <PhotoViewer photos={photos} />;
}

function MeetingPanel() {
  return (
    <>
      <p className="lede">
        Book a 15-minute intro call for AI and LLM engineering, data
        prototyping, or technical advisory. The first call is on me. You can
        also reach me at <a href="mailto:hi@nasrul.info">hi@nasrul.info</a>.
      </p>
      <Booking />
    </>
  );
}

function Booking() {
  const { resolvedTheme } = useTheme();
  const theme = resolvedTheme === 'dark' ? 'dark' : 'light';
  const [cal, setCal] = useState<typeof import('@calcom/embed-react') | null>(
    null,
  );

  useEffect(() => {
    let cancelled = false;
    import('@calcom/embed-react').then((mod) => {
      if (!cancelled) setCal(mod);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!cal) return;
    let cancelled = false;
    (async () => {
      const api = await cal.getCalApi({ namespace: CAL_NAMESPACE });
      if (cancelled) return;
      api('ui', {
        cssVarsPerTheme: {
          dark: { 'cal-brand': '#ffffff' },
          light: { 'cal-brand': '#111111' },
        },
        hideEventTypeDetails: false,
        layout: 'month_view',
        theme,
      });
      api('on', {
        action: 'bookingSuccessful',
        callback: () => {
          trackEvent('Booking');
        },
      });
    })();
    return () => {
      cancelled = true;
    };
  }, [cal, theme]);

  if (!cal) return null;
  const Embed = cal.default;
  return (
    <div className="booking">
      <Embed
        calLink={CAL_LINK}
        config={{ layout: 'month_view', theme }}
        namespace={CAL_NAMESPACE}
        style={{ height: '100%', overflow: 'scroll', width: '100%' }}
      />
    </div>
  );
}
