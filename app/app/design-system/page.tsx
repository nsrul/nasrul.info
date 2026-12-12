import type { Metadata } from "next";
import { Shell } from "@/components/shell";

export const metadata: Metadata = { title: "Colours | Nasrul Huda" };

const colors = [
  ["#f8f8f7", "Background"],
  ["#fffefe", "Card"],
  ["#666767", "Foreground"],
  ["#83817c", "Muted"],
  ["#e3e2e2", "Border"],
  ["#191918", "Ink"],
  ["#6262620d", "Chip"],
];

export default function DesignPage() {
  return (
    <Shell>
      <section className="lede">
        <div className="lede-narrow">
          <p className="drop">Colours used across this site.</p>
        </div>
      </section>
      <section className="tokens">
        {colors.map(([color, name]) => (
          <div className="swatch" key={name}>
            <i style={{ background: color }} />
            <span>
              {name} {color}
            </span>
          </div>
        ))}
        <p>Type is 11px semi-mono for the machine view, 12px light for navigation, and 24px for introductions. Corners are 2px. The page column stops at 1728px.</p>
      </section>
    </Shell>
  );
}
