"use client";

import { useEffect, useState } from "react";
import { SETTINGS_DEFAULTS } from "@/lib/settings-defaults";

const DEFAULTS = SETTINGS_DEFAULTS;

let cache = null;
let inflight = null;

export function useSettings() {
  const [settings, setSettings] = useState(cache || DEFAULTS);
  const [loaded, setLoaded] = useState(!!cache);

  useEffect(() => {
    if (cache) {
      setSettings(cache);
      setLoaded(true);
      return;
    }
    if (!inflight) {
      inflight = fetch("/api/settings")
        .then((r) => r.json())
        .then((d) => {
          cache = { ...DEFAULTS, ...d };
          return cache;
        })
        .catch(() => {
          cache = DEFAULTS;
          return cache;
        });
    }
    inflight.then((c) => {
      setSettings(c);
      setLoaded(true);
    });
  }, []);

  return { settings, loaded };
}

// Re-exported for files that already import the defaults from here
export { SETTINGS_DEFAULTS };
