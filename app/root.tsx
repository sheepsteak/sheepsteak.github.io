import highlightStyles from "highlight.js/styles/solarized-light.css?url";
import type { ReactNode } from "react";
import {
  isRouteErrorResponse,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  useRouteError,
} from "react-router";
import globalStyles from "../src/styles/global.css?url";
import { Analytics } from "./analytics";

export function links() {
  return [
    { rel: "stylesheet", href: globalStyles },
    { rel: "stylesheet", href: highlightStyles },
    { rel: "shortcut icon", href: "/images/favicon.png", type: "image/png" },
    {
      rel: "alternate",
      type: "application/rss+xml",
      title: "RSS",
      href: "http://feeds.feedburner.com/chrisshepherd",
    },
  ];
}

export function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <Analytics />
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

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
