"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { usePathname, useRouter } from "next/navigation";

type Mode = "human" | "machine";

type SiteState = {
  mode: Mode;
  setMode: (mode: Mode) => void;
  mono: boolean;
  toggleMono: () => void;
  night: boolean;
  toggleNight: () => void;
};

const SiteContext = createContext<SiteState | null>(null);

export function useSite() {
  const value = useContext(SiteContext);
  if (!value) throw new Error("useSite needs Providers");
  return value;
}

export function Providers({ children }: { children: React.ReactNode }) {
  const [mode, setMode] = useState<Mode>("human");
  const [mono, setMono] = useState(false);
  const [night, setNight] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    document.documentElement.classList.toggle("dark", night);
    document.documentElement.classList.toggle("mono", mono);
  }, [night, mono]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable)) return;
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      const go: Record<string, string> = {
        h: "/",
        w: "/writing",
        o: "/open-source",
        p: "/photos",
        m: "/meeting",
      };
      const next = go[event.key.toLowerCase()];
      if (!next) return;
      event.preventDefault();
      router.push(next);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [router]);

  const value = useMemo<SiteState>(
    () => ({
      mode,
      setMode: (next) => {
        setMode(next);
        if (pathname !== "/") router.push("/");
      },
      mono,
      toggleMono: () => setMono((on) => !on),
      night,
      toggleNight: () => setNight((on) => !on),
    }),
    [mode, mono, night, pathname, router],
  );

  return <SiteContext.Provider value={value}>{children}</SiteContext.Provider>;
}
