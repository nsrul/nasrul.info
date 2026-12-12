import type { Metadata } from "next";
import { Letter } from "@/components/letter";

export const metadata: Metadata = {
  title: "Nasrul Huda",
  description:
    "Nasrul Huda is an AI/ML engineer in Hamburg. He works at Pharos Labs and is studying for a Master's in Data Science and AI at Universität Hamburg.",
};

export default function HomePage() {
  return <Letter />;
}
