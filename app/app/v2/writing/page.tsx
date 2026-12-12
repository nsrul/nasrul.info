import Link from "next/link";
import { V2Shell } from "@/components/v2-shell";
import { posts } from "@/lib/content";

export const metadata = { title: "Writing | Nasrul Huda" };

export default function V2WritingPage() {
  return (
    <V2Shell>
      <section className="narrow" style={{ paddingTop: 48 }}>
        <h1 className="label">writing</h1>
        <p className="v2-copy">
          If you&apos;re interested in exploring the articles that inspire me and shape my thinking, that shelf is not published here yet.
        </p>
        <div className="posts" style={{ paddingLeft: 0, paddingRight: 0 }}>
          {posts.map((post) => (
            <Link className="post" href={`/writing/${post.slug}`} key={post.slug}>
              <p className="meta">
                {post.date}
                <span> — </span>
                {post.tags}
              </p>
              <h3>{post.title}</h3>
              <p>{post.excerpt}</p>
            </Link>
          ))}
        </div>
      </section>
    </V2Shell>
  );
}
