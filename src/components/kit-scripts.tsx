"use client";

import { useEffect } from "react";

/**
 * Loads the taste-skill kit (public/assets) once React has hydrated, so the
 * kit's DOM changes (moments, nav sheet, hover layer) never fight hydration.
 * Pages link with plain <a>, so every navigation is a full load and the kit
 * runs again on each page.
 */
const KIT = ["/assets/system.js", "/assets/motion/motion.js", "/assets/layout/layout.js"];

export function KitScripts() {
  useEffect(() => {
    if (document.querySelector("script[data-kit]")) return;
    for (const src of KIT) {
      const s = document.createElement("script");
      s.type = "module";
      s.src = src;
      s.async = false;
      s.dataset.kit = "";
      document.body.appendChild(s);
    }
  }, []);
  return null;
}
