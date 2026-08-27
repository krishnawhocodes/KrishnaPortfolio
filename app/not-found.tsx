import Link from "next/link";

import { files } from "@/lib/data/files";

export default function NotFound() {
  return (
    <main className="reader">
      <div className="reader-inner" style={{ maxWidth: 620, paddingTop: 96 }}>
        <p className="eyebrow">Error</p>
        <h1
          style={{
            fontFamily: "var(--font-display), sans-serif",
            fontSize: 44,
            fontWeight: 700,
            letterSpacing: "-0.03em",
            margin: 0,
            color: "var(--txt)",
          }}
        >
          File not found
        </h1>
        <pre
          style={{
            fontFamily: "var(--font-mono), monospace",
            fontSize: 13,
            color: "var(--dim)",
            background: "var(--panel)",
            border: "1px solid var(--line)",
            borderRadius: 9,
            padding: 16,
            marginTop: 24,
            overflowX: "auto",
          }}
        >
          <span style={{ color: "var(--good)" }}>~/krishna-dixit</span>{" "}
          <span style={{ color: "var(--accent)" }}>❯</span> cat that-file
          {"\n"}
          <span style={{ color: "var(--err)" }}>cat: that-file: No such file or directory</span>
        </pre>
        <p style={{ color: "var(--dim)", marginTop: 20, lineHeight: 1.7 }}>
          Nothing lives at this path. The workspace has {files.length} files, and the
          command palette will find any of them.
        </p>
        <div className="cta-row">
          <Link className="btn primary" href="/">
            Open README.md
          </Link>
          <Link className="btn" href="/resume" prefetch={false}>
            Read the résumé
          </Link>
        </div>
      </div>
    </main>
  );
}
