import type { CSSProperties, ReactNode } from 'react';

/**
 * Monochrome, two-tone. No accent hue.
 * Content canvas is light (or charcoal in dark mode); the left rails are the
 * darkest surface in both modes. "Accent" = pure contrast (primary tokens).
 */
const LIGHT: Record<string, string> = {
  // content
  '--kn-bg': '#ffffff',
  '--kn-surface': '#f7f7f8', // columns
  '--kn-surface-2': '#ffffff', // cards
  '--kn-surface-3': '#eef0f2',
  '--kn-border': 'rgba(0,0,0,0.08)',
  '--kn-border-strong': 'rgba(0,0,0,0.14)',
  '--kn-text': '#17191c',
  '--kn-text-muted': '#5e656d',
  '--kn-text-subtle': '#9aa0a6',
  // primary = black on white
  '--kn-primary': '#17191c',
  '--kn-primary-fg': '#ffffff',
  // left rails — charcoal regardless of mode
  '--kn-rail': '#18181b',
  '--kn-rail-text': '#e9e9ec',
  '--kn-rail-muted': '#9a9aa2',
  '--kn-rail-subtle': '#6c6c74',
  '--kn-rail-border': 'rgba(255,255,255,0.08)',
  '--kn-rail-hover': 'rgba(255,255,255,0.06)',
  '--kn-rail-active': 'rgba(255,255,255,0.12)',
};

const DARK: Record<string, string> = {
  '--kn-bg': '#0f1113',
  '--kn-surface': '#16181b',
  '--kn-surface-2': '#1c1f23',
  '--kn-surface-3': '#24282d',
  '--kn-border': 'rgba(255,255,255,0.08)',
  '--kn-border-strong': 'rgba(255,255,255,0.15)',
  '--kn-text': '#e7e9ec',
  '--kn-text-muted': '#9aa1a9',
  '--kn-text-subtle': '#6a7177',
  // primary = white on black
  '--kn-primary': '#ffffff',
  '--kn-primary-fg': '#111316',
  // left rails — near-black, darker than content
  '--kn-rail': '#060607',
  '--kn-rail-text': '#e7e9ec',
  '--kn-rail-muted': '#8b9198',
  '--kn-rail-subtle': '#5c6167',
  '--kn-rail-border': 'rgba(255,255,255,0.07)',
  '--kn-rail-hover': 'rgba(255,255,255,0.05)',
  '--kn-rail-active': 'rgba(255,255,255,0.10)',
};

export function Themed({ mode = 'dark', children }: { mode?: 'dark' | 'light'; children: ReactNode }) {
  const vars = {
    ...(mode === 'dark' ? DARK : LIGHT),
    colorScheme: mode,
  } as CSSProperties;
  return (
    <div
      style={vars}
      className="h-screen bg-[var(--kn-bg)] text-[var(--kn-text)] antialiased [font-feature-settings:'cv11','ss01']"
    >
      {children}
    </div>
  );
}
