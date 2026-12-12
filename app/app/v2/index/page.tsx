import Link from "next/link";
import { V2Shell } from "@/components/v2-shell";

export const metadata = { title: "Index | Nasrul Huda" };

const entries = [
  ["/", "Featured"],
  ["/writing", "Writing"],
  ["/open-source", "Open source"],
  ["/photos", "Photography"],
  ["/meeting", "Book a meeting"],
];

export default function IndexPage() {
  return (
    <V2Shell>
      <section className="narrow" style={{ paddingTop: 48 }}>
        <h1 className="label">index</h1>
        <ul className="plain">
          {entries.map(([href, label]) => (
            <li key={href}>
              <Link href={href}>{label}</Link>
            </li>
          ))}
        </ul>
      </section>
    </V2Shell>
  );
}
