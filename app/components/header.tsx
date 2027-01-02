import { usePostHog } from "@posthog/react";
import { Link } from "react-router";

import type { ThemePreference } from "../contexts/theme";

interface Props {
  chooseTheme: (value: ThemePreference) => void;
  preference: null | ThemePreference;
}

export function Header(props: Props) {
  return (
    <header className="shrink-0 border-b-2 border-border-strong">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-4 md:px-8">
        <Link
          className="text-xl font-black tracking-tight text-highlight"
          to="/">
          CHRIS SHEPHERD
        </Link>
        <nav
          aria-label="Main navigation"
          className="flex gap-4 text-sm font-bold uppercase tracking-widest text-muted-foreground">
          <Link to="/">Home</Link>
          <Link to="/posts">Posts</Link>
          <Link to="/about">About</Link>
        </nav>
        <ThemeSelector {...props} />
      </div>
    </header>
  );
}

function ThemeIcon({ theme }: { theme: ThemePreference }) {
  if (theme === "light") {
    return (
      <svg
        aria-hidden="true"
        fill="none"
        height="18"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.8"
        viewBox="0 0 24 24"
        width="18">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
      </svg>
    );
  }

  if (theme === "dark") {
    return (
      <svg
        aria-hidden="true"
        fill="none"
        height="18"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.8"
        viewBox="0 0 24 24"
        width="18">
        <path d="M20.2 15.1A8.5 8.5 0 0 1 8.9 3.8 8.5 8.5 0 1 0 20.2 15.1Z" />
      </svg>
    );
  }

  return (
    <svg
      aria-hidden="true"
      fill="none"
      height="18"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
      viewBox="0 0 24 24"
      width="18">
      <rect height="13" rx="1.5" width="18" x="3" y="3" />
      <path d="M8 21h8m-4-5v5" />
    </svg>
  );
}

function ThemeSelector({ chooseTheme, preference }: Props) {
  const posthog = usePostHog();

  return (
    <div
      aria-label="Color theme"
      className="inline-flex rounded-lg border border-border/40 p-1"
      role="group">
      {(["light", "dark", "system"] as const).map((theme) => (
        <button
          aria-label={`${theme[0].toUpperCase()}${theme.slice(1)} theme`}
          aria-pressed={preference === theme}
          className={`rounded-md p-2 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${
            preference === theme
              ? "bg-accent text-accent-foreground"
              : "text-muted-foreground hover:bg-muted/20"
          }`}
          data-theme-control={theme}
          key={theme}
          onClick={() => {
            posthog.capture("theme_changed", {
              previous_theme: preference,
              theme,
            });
            chooseTheme(theme);
          }}
          title={`${theme[0].toUpperCase()}${theme.slice(1)} theme`}
          type="button">
          <ThemeIcon theme={theme} />
        </button>
      ))}
    </div>
  );
}
