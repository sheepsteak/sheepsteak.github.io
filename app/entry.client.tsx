import { PostHogProvider } from "@posthog/react";
import posthog from "posthog-js";
import { startTransition, StrictMode } from "react";
import { hydrateRoot } from "react-dom/client";
import { type ClientOnErrorFunction, isRouteErrorResponse } from "react-router";
import { HydratedRouter } from "react-router/dom";

const posthogToken = import.meta.env.PROD
  ? import.meta.env.VITE_PUBLIC_POSTHOG_PROJECT_TOKEN?.trim()
  : undefined;
const posthogHost =
  import.meta.env.VITE_PUBLIC_POSTHOG_HOST?.trim() ||
  "https://eu.i.posthog.com";

if (posthogToken) {
  posthog.init(posthogToken, {
    api_host: posthogHost,
    capture_exceptions: true,
    cookieless_mode: "always",
    defaults: "2026-08-30",
    logs: {
      environment: import.meta.env.MODE,
      serviceName: "sheepsteak-github-io",
    },
    ui_host: posthogHost.includes("eu.")
      ? "https://eu.posthog.com"
      : "https://us.posthog.com",
  });
  // Only lines written through posthog.logger are exported; console output is not captured.
  posthog.logger.info("client_started", { path: window.location.pathname });
} else if (import.meta.env.PROD) {
  console.error(
    "VITE_PUBLIC_POSTHOG_PROJECT_TOKEN variable required by PostHog is missing or un-configured, this causes events to be silently missed. This error stops appearing once VITE_PUBLIC_POSTHOG_PROJECT_TOKEN is configured",
  );
}

// Errors React Router catches in the browser. Skip responses thrown on purpose (404s).
const onError: ClientOnErrorFunction = (error) => {
  if (!posthogToken) return;
  if (isRouteErrorResponse(error)) return;
  posthog.captureException(error);
  posthog.logger.error("route_error", {
    error_name: error instanceof Error ? error.name : typeof error,
    path: window.location.pathname,
  });
};

const app = (
  <StrictMode>
    <HydratedRouter onError={onError} />
  </StrictMode>
);

startTransition(() => {
  hydrateRoot(
    document,
    posthogToken ? (
      <PostHogProvider client={posthog}>{app}</PostHogProvider>
    ) : (
      app
    ),
  );
});
