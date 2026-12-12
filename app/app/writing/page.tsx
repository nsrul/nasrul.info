import type { Metadata } from "next";
import Link from "next/link";
import { Shell } from "@/components/shell";
import { posts } from "@/lib/content";

export const metadata: Metadata = { title: "Writing | Nasrul Huda" };

export default function WritingPage() {
  return (
    <Shell>
      <section className="lede">
        <div className="lede-narrow">
          <p className="drop">Nothing published here yet.</p>
        </div>
      </section>
      <section className="posts">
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
      </section>
    </Shell>
  );
}
