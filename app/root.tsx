import type { ReactNode } from "react";

import gruvboxDarkHighlightStyles from "highlight.js/styles/gruvbox-dark.css?url";
import gruvboxLightHighlightStyles from "highlight.js/styles/gruvbox-light.css?url";
import {
  isRouteErrorResponse,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  useRouteError,
} from "react-router";

import { Analytics } from "./analytics";
import globalStyles from "./styles/global.css?url";

export default function App() {
  return <Outlet />;
}

export function ErrorBoundary() {
  const error = useRouteError();
  const message = isRouteErrorResponse(error)
    ? `${error.status} ${error.statusText}`
    : error instanceof Error
      ? error.message
      : "An unexpected error occurred.";

  return (
    <main className="mx-auto max-w-lg px-3 py-6 md:max-w-3xl md:px-6">
      <h1 className="text-4xl font-bold">Something went wrong</h1>
      <p className="mt-4">{message}</p>
    </main>
  );
}

export function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta content="width=device-width, initial-scale=1" name="viewport" />
        <Meta />
        <Links />
        <script
          dangerouslySetInnerHTML={{
            __html: `(() => {
              let preference;
              try {
                preference = window.localStorage.getItem("theme");
              } catch {}
              if (
                preference !== "light" &&
                preference !== "dark" &&
                preference !== "system"
              ) {
                preference = "system";
              }
              const dark =
                preference === "dark" ||
                (preference !== "light" &&
                  window.matchMedia("(prefers-color-scheme: dark)").matches);
              document.documentElement.dataset.theme = dark ? "dark" : "light";
              document.documentElement.dataset.themePreference = preference;
              const light = document.getElementById("highlight-light");
              const darkStyles = document.getElementById("highlight-dark");
              if (light) light.media = dark ? "not all" : "all";
              if (darkStyles) darkStyles.media = dark ? "all" : "not all";
            })();`,
          }}
        />
      </head>
      <body className="flex min-h-dvh flex-col">
        {children}
        <Analytics />
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export function links() {
  return [
    { href: globalStyles, rel: "stylesheet" },
    {
      href: gruvboxLightHighlightStyles,
      id: "highlight-light",
      rel: "stylesheet",
    },
    {
      href: gruvboxDarkHighlightStyles,
      id: "highlight-dark",
      media: "not all",
      rel: "stylesheet",
    },
    { href: "/images/favicon.png", rel: "shortcut icon", type: "image/png" },
    {
      href: "http://feeds.feedburner.com/chrisshepherd",
      rel: "alternate",
      title: "RSS",
      type: "application/rss+xml",
    },
  ];
}
