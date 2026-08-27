import GitGraph from "@/components/viz/GitGraph";

export default function TimelineDoc() {
  return (
    <article className="doc" style={{ maxWidth: 900 }}>
      <p className="eyebrow">CAREER.graph</p>
      <h1>Career graph</h1>
      <p>
        Ten commits, newest first, the way <code>git log --graph</code> prints them. The{" "}
        <strong>work</strong> branch opens in April 2026 when the Rivaem contract starts and
        merges back in August 2026 when it ships. Everything else lands on{" "}
        <strong>main</strong>: coursework, three projects, and five hackathon placements.
      </p>
      <p className="sub">Click any commit to open the file it belongs to.</p>

      <div style={{ marginTop: 26 }}>
        <GitGraph />
      </div>
    </article>
  );
}
