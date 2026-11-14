import IdentityPane, {
  SectionNav,
  usePaneKeyboard,
} from '@components/IdentityPane';
import { resources, type Resource } from '@data/resources';
import { useRef, useState } from 'react';

type FilterId = 'all' | 'reading' | 'video';

function resolveDomain(resource: Resource): string {
  if (resource.source) return resource.source;
  try {
    return new URL(resource.link).hostname.replace(/^www\./, '');
  } catch {
    return '';
  }
}

function faviconDomain(resource: Resource): string | null {
  if (
    resource.kind === 'video' ||
    resource.kind === 'paper' ||
    resource.kind === 'novella'
  ) {
    return null;
  }
  if (resource.source === 'yudkowsky.net') {
    return null;
  }
  if (resource.source) {
    return resource.source;
  }
  try {
    return new URL(resource.link).hostname;
  } catch {
    return null;
  }
}

export default function Resources() {
  const paneRef = useRef<HTMLElement>(null);
  const [filter, setFilter] = useState<FilterId>('all');
  usePaneKeyboard(paneRef);

  const readingCount = resources.filter((item) => item.kind !== 'video').length;
  const videoCount = resources.filter((item) => item.kind === 'video').length;

  const visible = resources.filter((item) => {
    if (filter === 'reading') return item.kind !== 'video';
    if (filter === 'video') return item.kind === 'video';
    return true;
  });

  const filters: { count: number; id: FilterId; label: string }[] = [
    { count: resources.length, id: 'all', label: 'All' },
    { count: readingCount, id: 'reading', label: 'Reading' },
    { count: videoCount, id: 'video', label: 'Video' },
  ];

  return (
    <div className="portfolio">
      <IdentityPane />
      <SectionNav current={null} />
      <main aria-label="Resources" className="pane-b" ref={paneRef}>
        <div className="resource-board">
          <header className="resources-header">
            <p className="resources-lede">
              Articles, essays, books, and videos that have shaped my thinking.
            </p>
            <div
              aria-label="Filter resources by format"
              className="resources-filters"
              role="group"
            >
              {filters.map((tab) => (
                <button
                  aria-pressed={filter === tab.id}
                  className="resource-filter"
                  key={tab.id}
                  onClick={() => setFilter(tab.id)}
                  type="button"
                >
                  <span>{tab.label}</span>
                  <span className="resource-filter-count">{tab.count}</span>
                </button>
              ))}
            </div>
          </header>

          <ol className="resources">
            {visible.map((resource, index) => {
              const domain = resolveDomain(resource);
              return (
                <li key={resource.link}>
                  <a href={resource.link} rel="noreferrer">
                    <span className="resource-meta">
                      <span className="resource-index">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <ResourceGlyph resource={resource} />
                      <span className="resource-origin">{domain}</span>
                      <span aria-hidden="true">·</span>
                      <span className="resource-kind">{resource.kind}</span>
                      <span aria-hidden="true" className="resource-arrow">
                        ↗
                      </span>
                    </span>
                    <span className="resource-heading">
                      <span className="resource-title">{resource.title}</span>
                    </span>
                    {resource.description ? (
                      <span className="resource-desc">
                        {resource.description}
                      </span>
                    ) : null}
                  </a>
                </li>
              );
            })}
          </ol>
        </div>
      </main>
    </div>
  );
}

function ResourceGlyph({ resource }: { resource: Resource }) {
  const [failed, setFailed] = useState(false);
  const host = faviconDomain(resource);

  if (resource.kind === 'video') {
    return (
      <span aria-hidden="true" className="resource-glyph">
        <svg viewBox="0 0 14 14">
          <rect
            fill="none"
            height="10"
            rx="1.8"
            stroke="currentColor"
            strokeWidth="1.2"
            width="12"
            x="1"
            y="2"
          />
          <path d="M5.6 4.7 9.5 7l-3.9 2.3V4.7Z" fill="currentColor" />
        </svg>
      </span>
    );
  }

  if (resource.kind === 'paper' || resource.kind === 'novella' || failed || !host) {
    return (
      <span aria-hidden="true" className="resource-glyph">
        <svg viewBox="0 0 14 14">
          <path
            d="M3 1.8h5.6L11 4.2v8H3V1.8Z"
            fill="none"
            stroke="currentColor"
            strokeLinejoin="round"
            strokeWidth="1.2"
          />
          <path
            d="M5 6.3h4M5 8.6h4"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeWidth="1.2"
          />
        </svg>
      </span>
    );
  }

  return (
    <span aria-hidden="true" className="resource-glyph is-favicon">
      <img
        alt=""
        height={32}
        loading="lazy"
        onError={() => setFailed(true)}
        src={`https://www.google.com/s2/favicons?domain=${host}&sz=32`}
        width={32}
      />
    </span>
  );
}
