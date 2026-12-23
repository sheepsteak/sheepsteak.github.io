import { useEffect } from "react";
import { useLocation } from "react-router";

declare global {
  interface Window {
    insights?: {
      init: (siteKey: string) => void;
      trackPages: () => void;
    };
  }
}

let loadInsights: Promise<void> | undefined;
let insightsInitialized = false;

function loadInsightsScript() {
  if (window.insights) {
    return Promise.resolve();
  }

  if (!loadInsights) {
    loadInsights = new Promise((resolve) => {
      const script = document.createElement("script");
      script.async = true;
      script.src = "https://getinsights.io/js/insights.js";
      script.addEventListener("load", () => resolve(), { once: true });
      document.head.append(script);
    });
  }

  return loadInsights;
}

export function Analytics() {
  const { pathname } = useLocation();

  useEffect(() => {
    void loadInsightsScript().then(() => {
      if (!window.insights) {
        return;
      }

      if (!insightsInitialized) {
        window.insights.init("h67xr3y6eHc2F1IE");
        insightsInitialized = true;
      }

      window.insights.trackPages();
    });
  }, [pathname]);

  return null;
}
