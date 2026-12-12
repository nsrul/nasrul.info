import { Shell } from "@/components/shell";
import { works } from "@/lib/content";

export function generateStaticParams() {
  return works.map((work) => ({ slug: work.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const work = works.find((item) => item.slug === slug);
  return { title: work ? `${work.title} | Nasrul Huda` : "Work | Nasrul Huda" };
}

export default async function ExperiencePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const work = works.find((item) => item.slug === slug) ?? works[0];
  return (
    <Shell>
      <article className="essay">
        <p className="meta">{work.kicker}</p>
        <h1>{work.title}</h1>
        <p>{work.summary}</p>
        <p>
          <a href={work.external}>External</a>
        </p>
      </article>
    </Shell>
  );
}
