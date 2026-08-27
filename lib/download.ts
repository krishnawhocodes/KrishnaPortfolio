"use client";

import { profile } from "./data/resume";

/**
 * Programmatic download, for the places where the trigger is a command or a
 * palette entry rather than a link. Anywhere there is a real control, use a
 * plain `<a href download>` instead — it works without JavaScript.
 */
export function downloadResume() {
  const a = document.createElement("a");
  a.href = profile.resumePdf;
  a.download = profile.resumeFileName;
  a.rel = "noopener";
  document.body.appendChild(a);
  a.click();
  a.remove();
}
