import "server-only";

import { createHighlighter, type Highlighter } from "shiki";

import { gwaliorDay, gwaliorNight, THEME_IDS } from "./themes";

const LANGS = [
  "markdown",
  "json",
  "typescript",
  "tsx",
  "javascript",
  "python",
  "java",
  "sql",
  "bash",
] as const;

let highlighterPromise: Promise<Highlighter> | null = null;

function getHighlighter(): Promise<Highlighter> {
  highlighterPromise ??= createHighlighter({
    themes: [gwaliorNight, gwaliorDay, "dracula", "monokai"],
    langs: [...LANGS],
  });
  return highlighterPromise;
}

/**
 * Emits one `<pre class="shiki">` carrying a CSS variable per theme
 * (`--shiki-gwalior-night`, `--shiki-dracula`, …) so switching themes at
 * runtime is a `data-theme` attribute change, not a re-render.
 */
export async function highlight(
  code: string,
  lang: string
): Promise<{ html: string; lines: number }> {
  const hl = await getHighlighter();
  const loaded = hl.getLoadedLanguages();
  const safeLang = loaded.includes(lang) ? lang : "text";

  // A trailing newline makes Shiki emit a final empty line that renders at zero
  // height — the gutter would then be one number taller than the code.
  const html = hl.codeToHtml(code.replace(/\n+$/, ""), {
    lang: safeLang,
    themes: Object.fromEntries(THEME_IDS.map((id) => [id, id])),
    defaultColor: false,
  });

  // Count what Shiki actually emitted rather than what the source implies —
  // trailing-newline handling differs by grammar, and a guess drifts the gutter.
  return { html, lines: (html.match(/class="line"/g) ?? []).length };
}

function lines(code: string): string[] {
  return code.replace(/\n+$/, "").split("\n");
}

/**
 * Minimap bars. Width tracks line length, hue tracks what the line
 * mostly is — a cheap approximation that reads correctly at 3px tall.
 */
export function minimapRows(code: string): { w: number; k: string }[] {
  return lines(code).map((line) => {
    const t = line.trim();
    const w = Math.min(100, Math.round((line.length / 76) * 100));
    let k = "plain";
    if (!t) k = "blank";
    else if (/^(\/\/|#|\*|\/\*|--|"""|<!--)/.test(t)) k = "comment";
    else if (/\b(function|def|class|const|let|var|export|import|public|private)\b/.test(t))
      k = "keyword";
    else if (/["'`]/.test(t)) k = "string";
    else if (/[{}[\]()]/.test(t)) k = "punct";
    return { w, k };
  });
}
