import '@/assets/styles/portfolio.css';
import AnalyticsTracker from '@components/AnalyticsTracker';
import CursorReadout from '@components/CursorReadout';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/react';
import { ThemeProvider, useTheme } from 'next-themes';
import { useEffect, useLayoutEffect } from 'react';
import { syncViewport } from '@lib/viewport';

export function AppShell({ children }: { children: React.ReactNode }) {
  useLayoutEffect(() => {
    syncViewport()
  }, [])

  return (
    <div className="portfolio-shell">
      {children}
      <CursorReadout />
      <PortfolioThemeColor />
      <Analytics />
      <SpeedInsights />
      <AnalyticsTracker />
    </div>
  );
}

function PortfolioThemeColor() {
  const { resolvedTheme } = useTheme();
  useEffect(() => {
    const color = resolvedTheme === 'dark' ? '#141312' : '#f5f1ea';
    document.querySelectorAll('meta[name="theme-color"]').forEach((meta) => {
      meta.setAttribute('content', color);
    });
  }, [resolvedTheme]);
  return null;
}

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="light"
      disableTransitionOnChange
      enableSystem={false}
    >
      {children}
    </ThemeProvider>
  );
}
