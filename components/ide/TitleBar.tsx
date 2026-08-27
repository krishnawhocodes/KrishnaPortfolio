"use client";

import Link from "next/link";

import type { VFile } from "@/lib/data/files";
import { profile } from "@/lib/data/resume";
import { useIde } from "@/lib/store";
import { BookIcon, DownloadIcon, PaletteIcon } from "@/components/icons";

export default function TitleBar({ file }: { file?: VFile }) {
  const setPalette = useIde((s) => s.setPalette);

  return (
    <header className="titlebar">
      <div className="tb-dots" aria-hidden="true">
        <i style={{ background: "var(--err)" }} />
        <i style={{ background: "var(--warn)" }} />
        <i style={{ background: "var(--good)" }} />
      </div>

      <div className="tb-title">
        {file ? file.name + " — " : ""}krishna-dixit — kd-code
      </div>

      <div className="tb-right">
        <button
          className="tb-btn no-mobile"
          onClick={() => setPalette("commands")}
          aria-label="Open command palette"
          title="Command palette"
        >
          <PaletteIcon width={13} height={13} />
          <span aria-hidden="true">Ctrl K</span>
        </button>

        <Link
          className="tb-btn tb-icon no-mobile"
          href="/resume"
          prefetch={false}
          aria-label="Read the résumé in the browser"
          title="Read in browser"
        >
          <BookIcon width={13} height={13} />
        </Link>

        {/* A plain anchor, so the PDF downloads without JavaScript. */}
        <a
          className="tb-btn"
          href={profile.resumePdf}
          download={profile.resumeFileName}
          title="Download the résumé as a PDF"
        >
          <DownloadIcon width={13} height={13} />
          <span>Résumé</span>
        </a>

        <Link className="tb-btn primary" href="/contact">
          Hire me
        </Link>
      </div>
    </header>
  );
}
