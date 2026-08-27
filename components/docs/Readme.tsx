import Link from "next/link";

import { headlineMetrics, profile, projects } from "@/lib/data/resume";
import { DownloadIcon, SparkIcon, TerminalIcon } from "@/components/icons";

export default function Readme() {
  return (
    <article className="doc">
      <p className="eyebrow">README.md</p>

      <h1>{profile.name}</h1>

      <p
        style={{
          fontFamily: "var(--font-mono), monospace",
          fontSize: 13.5,
          color: "var(--dim)",
          margin: "10px 0 0",
        }}
      >
        <span style={{ color: "var(--accent)" }}>{profile.role}</span>
        {"  ·  "}
        Seeking {profile.seeking} roles
        {"  ·  "}
        {profile.location}
      </p>

      <p style={{ fontSize: 17, lineHeight: 1.65, marginTop: 22, maxWidth: "60ch" }}>
        Computer Science undergraduate at MITS Gwalior who ships AI systems end to end —
        OCR pipelines, forecasting services, and a production SaaS backend. Most recently{" "}
        <strong>Lead Software Developer at Rivaem Technologies</strong>, where I owned API
        performance for a live platform.
      </p>

      <div className="metrics">
        {headlineMetrics.map((m) => (
          <div className="metric" key={m.label}>
            <div className="mv">{m.value}</div>
            <div className="ml">{m.label}</div>
            <div className="mc">{m.context}</div>
          </div>
        ))}
      </div>

      <div className="cta-row">
        <a
          className="btn primary"
          href={profile.resumePdf}
          download={profile.resumeFileName}
        >
          <DownloadIcon width={15} height={15} />
          Download résumé (PDF)
        </a>
        <Link className="btn" href="/contact">
          <SparkIcon width={15} height={15} />
          Get in touch
        </Link>
        <Link className="btn" href="/projects/medrisk-ai">
          <TerminalIcon width={15} height={15} />
          See MedRisk AI run
        </Link>
      </div>
      <p style={{ fontSize: 12.5, color: "var(--dim)", margin: "2px 0 0" }}>
        One page, PDF. Prefer to read it here?{" "}
        <Link href="/resume" prefetch={false}>
          Open the plain résumé view
        </Link>
        .
      </p>

      <h2>Shipped</h2>
      <div className="proj-list">
        {projects.map((p) => (
          <Link key={p.slug} href={"/projects/" + p.slug} className="proj">
            <span className="proj-head">
              <span className="proj-name">{p.name}</span>
              <span className="proj-metric">{p.metrics[0].v}</span>
            </span>
            <span className="proj-tag">{p.tagline}</span>
            <span className="proj-stack">{p.stack.join(" · ")}</span>
          </Link>
        ))}
      </div>

      <h2>Highlights</h2>
      <ul>
        <li>
          <strong>Winner, IKIGAI National Hackathon 2026</strong> — one of five placements
          since 2024.
        </li>
        <li>
          <strong>90%+ extraction accuracy</strong> on multi-page scanned medical PDFs,
          reached through validation rules and preprocessing rather than a bigger model.
        </li>
        <li>
          <strong>Under 200ms</strong> end-to-end inference, enforced as a CI check rather
          than hoped for.
        </li>
        <li>
          <strong>+30% API response time</strong> on a production SaaS platform, leading a
          4-engineer Agile team.
        </li>
      </ul>

      <h2>Currently</h2>
      <p>{profile.availability}</p>

      <blockquote>
        <p>
          This portfolio is a working editor. Press <code>Ctrl</code> <code>K</code> to jump
          anywhere, <code>Ctrl</code> <code>Shift</code> <code>F</code> to search every
          file, or type <code>help</code> in the terminal below.
        </p>
      </blockquote>
    </article>
  );
}
