"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import { useIde } from "@/lib/store";
import { SparkIcon } from "@/components/icons";

/** The availability notice, as an editor notification. Shown once. */
export default function HireToast() {
  const seen = useIde((s) => s.toastSeen);
  const hydrated = useIde((s) => s.hydrated);
  const dismiss = useIde((s) => s.dismissToast);
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (!hydrated || seen) return;
    const t = setTimeout(() => setShow(true), 14000);
    return () => clearTimeout(t);
  }, [hydrated, seen]);

  if (!show) return null;

  const close = () => {
    setShow(false);
    dismiss();
  };

  return (
    <div className="toast" role="status">
      <div className="toast-title">
        <SparkIcon width={14} height={14} style={{ color: "var(--accent)" }} />
        Krishna is available
      </div>
      <p className="toast-body">
        Internships now, full-time from June 2027. The Rivaem contract closed in August 2026,
        so there is no notice period.
      </p>
      <div className="toast-actions">
        <Link className="btn primary" href="/contact" onClick={close} style={{ height: 30, fontSize: 12.5 }}>
          Get in touch
        </Link>
        <button className="btn" onClick={close} style={{ height: 30, fontSize: 12.5 }}>
          Later
        </button>
      </div>
    </div>
  );
}
