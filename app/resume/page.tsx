import type { Metadata } from "next";
import Link from "next/link";

import {
  achievements,
  certifications,
  education,
  experience,
  fundamentals,
  languages,
  profile,
  projects,
  skillGroups,
} from "@/lib/data/resume";

import { EmailLink, PrintButton } from "./ResumeActions";

export const metadata: Metadata = {
  title: "Résumé",
  description:
    "The full résumé of Krishna Dixit — Lead Software Developer, B.Tech Computer Science at MITS Gwalior, seeking SDE roles.",
  alternates: { canonical: "/resume" },
};

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="cv-section">
      <h2 className="cv-h2">{title}</h2>
      {children}
    </section>
  );
}

export default function ResumePage() {
  return (
    <main className="reader">
      <div className="reader-bar">
        <Link className="btn" href="/" style={{ height: 32 }}>
          ← Back to the editor
        </Link>
        <span style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <PrintButton />
          <a
            className="btn primary"
            href={profile.resumePdf}
            download={profile.resumeFileName}
            style={{ height: 32 }}
          >
            Download PDF
          </a>
        </span>
      </div>

      <div className="reader-inner cv">
        <header className="cv-head">
          <h1>{profile.name}</h1>
          <p className="cv-role">
            {profile.role} · Seeking {profile.seeking} roles
          </p>
          <p className="cv-contact">
            <EmailLink />
            <span aria-hidden="true"> | </span>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
              {profile.linkedinLabel}
            </a>
            <span aria-hidden="true"> | </span>
            <a href={profile.github} target="_blank" rel="noopener noreferrer">
              {profile.githubLabel}
            </a>
            <span aria-hidden="true"> | </span>
            {profile.location}
          </p>
        </header>

        <Section title="Career Objective">
          <p className="cv-p">{profile.objective}</p>
        </Section>

        <Section title="Education">
          <div className="cv-row">
            <strong>{education.institution}</strong>
            <span className="cv-meta">{education.location}</span>
          </div>
          <div className="cv-row">
            <span>
              {education.degree} — CGPA: {education.cgpa}/{education.cgpaScale}
            </span>
            <span className="cv-meta">
              {education.start} – {education.end}
            </span>
          </div>
          <ul className="cv-ul">
            <li>
              Relevant coursework: {education.coursework.join(", ")} (with grounding in{" "}
              {education.mathGrounding.join(", ").toLowerCase()}).
            </li>
          </ul>
        </Section>

        <Section title="Technical Skills">
          {skillGroups.map((g) => (
            <p className="cv-skill" key={g.slug}>
              <strong>{g.label}:</strong> {g.items.join(", ")}
            </p>
          ))}
          <p className="cv-skill">
            <strong>Programming &amp; CS Fundamentals:</strong> {languages.join(", ")},{" "}
            {fundamentals.join(", ")}
          </p>
        </Section>

        <Section title="Work Experience">
          {experience.map((e) => (
            <div key={e.slug} className="cv-block">
              <div className="cv-row">
                <strong>{e.company}</strong>
                <span className="cv-meta">{e.location}</span>
              </div>
              <div className="cv-row">
                <span>
                  {e.title}, {e.type}
                </span>
                <span className="cv-meta">
                  {e.start} – {e.end}
                </span>
              </div>
              <ul className="cv-ul">
                {e.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </div>
          ))}
        </Section>

        <Section title="Projects">
          {projects.map((p) => (
            <div key={p.slug} className="cv-block">
              <div className="cv-row">
                <strong>{p.name}</strong>
                {p.live && (
                  <a href={p.live} target="_blank" rel="noopener noreferrer" className="cv-meta">
                    {p.liveLabel}
                  </a>
                )}
              </div>
              <p className="cv-stack">{p.stack.join(", ")}</p>
              <ul className="cv-ul">
                {p.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </div>
          ))}
        </Section>

        <Section title="Achievements &amp; Certifications">
          <ul className="cv-ul">
            {achievements.map((a) => (
              <li key={a.id}>
                {a.title} | {a.org} ({a.when})
              </li>
            ))}
            <li>
              Certifications:{" "}
              {certifications.map((c) => c.name + " (" + c.publisher + ")").join(" | ")}
            </li>
          </ul>
        </Section>

        <footer className="cv-foot">
          <p>
            This page mirrors the PDF exactly.{" "}
            <a href={profile.resumePdf} download={profile.resumeFileName}>
              Download the original (one page, PDF)
            </a>{" "}
            or <Link href="/">open the full portfolio</Link> — searchable, with a working
            terminal and live demonstrations of every project above.
          </p>
        </footer>
      </div>
    </main>
  );
}
