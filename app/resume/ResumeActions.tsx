"use client";

import { useState } from "react";

import { profile } from "@/lib/data/resume";

export function PrintButton() {
  return (
    <button className="btn" onClick={() => window.print()} style={{ height: 32 }}>
      Print this page
    </button>
  );
}

/** Rendered in the browser so the address is never in the served HTML. */
export function EmailLink() {
  const [shown, setShown] = useState(false);
  const address = profile.emailUser + "@" + profile.emailDomain;

  if (!shown) {
    return (
      <button
        onClick={() => setShown(true)}
        style={{ color: "var(--accent)", textDecoration: "underline" }}
      >
        show email
      </button>
    );
  }
  return <a href={"mailto:" + address}>{address}</a>;
}
