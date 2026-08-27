"use client";

import { useEffect, useState } from "react";

import { useIde } from "@/lib/store";

/**
 * One pointer at the command palette, once, three seconds in.
 * Dismisses on any click or keypress and never comes back.
 */
export default function CoachMark() {
  const seen = useIde((s) => s.coachSeen);
  const hydrated = useIde((s) => s.hydrated);
  const dismiss = useIde((s) => s.dismissCoach);
  const setPalette = useIde((s) => s.setPalette);
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (!hydrated || seen) return;
    const t = setTimeout(() => setShow(true), 3000);
    return () => clearTimeout(t);
  }, [hydrated, seen]);

  useEffect(() => {
    if (!show) return;
    const off = () => {
      setShow(false);
      dismiss();
    };
    window.addEventListener("click", off, { once: true });
    window.addEventListener("keydown", off, { once: true });
    const t = setTimeout(off, 14000);
    return () => {
      window.removeEventListener("click", off);
      window.removeEventListener("keydown", off);
      clearTimeout(t);
    };
  }, [show, dismiss]);

  if (!show) return null;

  return (
    <div className="coach" role="status">
      <button
        onClick={() => setPalette("commands")}
        style={{ display: "flex", alignItems: "center", gap: 9, color: "inherit" }}
      >
        <kbd>Ctrl</kbd>
        <kbd>K</kbd>
        <span>jumps anywhere</span>
      </button>
    </div>
  );
}
