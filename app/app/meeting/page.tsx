import type { Metadata } from "next";
import { Shell } from "@/components/shell";

export const metadata: Metadata = { title: "Book a meeting | Nasrul Huda" };

export default function MeetingPage() {
  return (
    <Shell>
      <section className="lede">
        <div className="lede-narrow">
          <p className="drop">
            Book a 15-minute intro call for AI and LLM engineering, data prototyping, or technical advisory. The first call is on me. You can also reach me at{" "}
            <a href="mailto:hi@nasrul.info">hi@nasrul.info</a>.
          </p>
          <p>
            <a href="https://cal.com/nasrul-huda/15min">Book a 15-minute call</a>
          </p>
        </div>
      </section>
    </Shell>
  );
}
