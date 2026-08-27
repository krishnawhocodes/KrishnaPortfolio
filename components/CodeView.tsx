import { highlight, minimapRows } from "@/lib/shiki";

export default async function CodeView({ code, lang }: { code: string; lang: string }) {
  const { html, lines } = await highlight(code, lang);

  return (
    <div className="codeview">
      <div className="gutter" aria-hidden="true">
        {Array.from({ length: lines }, (_, i) => (
          <div key={i}>{i + 1}</div>
        ))}
      </div>
      <div className="code-host" dangerouslySetInnerHTML={{ __html: html }} />
    </div>
  );
}

export function Minimap({ code }: { code: string }) {
  const rows = minimapRows(code);
  return (
    <div className="minimap no-mobile" aria-hidden="true">
      {rows.map((r, i) => (
        <div key={i} className="mm" data-k={r.k} style={{ width: Math.max(6, r.w) + "%" }} />
      ))}
    </div>
  );
}
