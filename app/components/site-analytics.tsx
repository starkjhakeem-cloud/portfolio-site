"use client";

import { Analytics } from "@vercel/analytics/next";
import { useSyncExternalStore } from "react";

function subscribe() {
  return () => {};
}
function enabled() {
  return (
    navigator.doNotTrack !== "1" &&
    !(navigator as Navigator & { globalPrivacyControl?: boolean })
      .globalPrivacyControl
  );
}

export function SiteAnalytics({ paths }: { paths: string[] }) {
  const allowed = useSyncExternalStore(subscribe, enabled, () => false);
  if (!allowed) return null;
  return (
    <Analytics
      beforeSend={(event) => {
        const url = new URL(event.url, location.origin);
        if (
          event.type !== "pageview" ||
          url.origin !== location.origin ||
          !paths.includes(url.pathname)
        )
          return null;
        return { ...event, url: url.origin + url.pathname };
      }}
    />
  );
}
