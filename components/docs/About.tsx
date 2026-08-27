import Link from "next/link";

export default function About() {
  return (
    <article className="doc">
      <p className="eyebrow">src/about.md</p>
      <h1>I build systems that turn messy input into something a machine can act on.</h1>

      <h2>How I got here</h2>
      <p>
        I started my B.Tech at <strong>MITS Gwalior</strong> in September 2023. The
        coursework gave me the fundamentals — data structures, algorithms, DBMS, operating
        systems, computer networks. Machine Learning gave me the direction.
      </p>
      <p>
        What actually taught me the craft was shipping. Three projects, three languages,
        three problem shapes:
      </p>
      <ul>
        <li>
          <Link href="/projects/medrisk-ai">
            <strong>MedRisk AI</strong>
          </Link>{" "}
          — document AI. Lab reports arrive as scanned PDFs with no structure at all.
          Getting to 90%+ extraction accuracy was less about the model and more about
          validation rules, preprocessing, and knowing what a biomarker is supposed to
          look like.
        </li>
        <li>
          <Link href="/projects/scan-and-save">
            <strong>Scan &amp; Save</strong>
          </Link>{" "}
          — time series. Prophet on 8,760+ hourly FX records, but the interesting
          constraint was personalisation: the model has to be useful after ten data points,
          not ten thousand.
        </li>
        <li>
          <Link href="/projects/sagit">
            <strong>SAGIT</strong>
          </Link>{" "}
          — static analysis, co-built. AST diffing to detect what a commit{" "}
          <em>means</em>. Reaching F1 0.90 across three repositories meant building a
          ground-truth benchmark first, then arguing with it.
        </li>
      </ul>

      <h2>Then production</h2>
      <p>
        At{" "}
        <Link href="/experience/rivaem">
          <strong>Rivaem Technologies</strong>
        </Link>{" "}
        I moved from projects to a live SaaS platform as Lead Software Developer, April to
        August 2026. Different discipline — sprint planning, code review, tests, and a
        4-engineer team depending on the thing not breaking. I improved API response times
        by 30% and owned the automation logic behind the platform&rsquo;s data workflows
        end to end.
      </p>

      <h2>Where I&rsquo;m going</h2>
      <p>
        <strong>Software development engineering</strong>, with applied AI as the
        specialism. The through-line in everything above is the same: unstructured input,
        a model in the middle, and a hard requirement that the output be trustworthy and
        fast. That is the problem I want to keep solving — inside a product team that
        ships.
      </p>

      <h2>Outside the editor</h2>
      <p>
        Five hackathon placements since 2024, including a national win at{" "}
        <Link href="/achievements">IKIGAI 2026</Link>. Hackathons are the closest thing to
        production pressure you get as an undergraduate — a real deadline, a real demo, and
        no partial credit.
      </p>

      <h2>About this site</h2>
      <p>
        It is an IDE because I wanted the portfolio to be the same kind of artifact as the
        work it describes. The search bar really searches. The terminal really runs. Every
        tab is a real URL, and every claim on it has a file you can open.
      </p>
      <p className="sub">
        Built with Next.js, TypeScript, Shiki and hand-authored SVG. No chart library, no
        editor bundle, no analytics that need a cookie banner.
      </p>
    </article>
  );
}
