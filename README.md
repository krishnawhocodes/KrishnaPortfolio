# kd-code

Krishna Dixit's portfolio, built as a working IDE rather than a page that looks
like one. The search bar searches, the terminal runs, and every tab is a real
URL you can share.

Live: https://krishnadixit.dev

## Why it is built this way

Every claim on the résumé has a file you can open, and the three project claims
are demonstrated rather than asserted — the MedRisk AI pipeline streams its
stages against a 200ms budget, the Scan & Save forecast tightens as you drag a
slider to ten data points, and the SAGIT diff switches between textual and
semantic views.

Three things keep the concept from becoming a costume:

- **The real PDF is one click away.** `public/Krishna_Dixit_Resume.pdf` is the
  résumé exactly as sent to employers, wired to the title bar, the explorer, the
  README, the command palette, and the `resume` command — as plain
  `<a download>` links, so it works with JavaScript disabled. `/resume` renders
  the same content as an indexable HTML page for people who would rather read
  than download.
- **Every route is server-rendered.** The résumé text is in the HTML source, so
  a crawler with JavaScript disabled still sees a complete portfolio.
- **Every animation has a zero-interaction fallback.** Scroll-triggered panels
  resolve on a timer if `IntersectionObserver` never reports, so nothing can sit
  permanently blank.

## Stack

| Layer | Choice | Why |
| --- | --- | --- |
| Framework | Next.js 16, App Router, TypeScript | Server Components put the content in the HTML |
| Highlighting | Shiki | VS Code's own engine, run at build time — no editor bundle shipped |
| State | Zustand | Tabs, panels, theme and terminal share one store so a command can drive the UI |
| Terminal | Custom React component | xterm.js is 300kb of PTY emulation; this needs a command router |
| Charts | Hand-authored SVG | The six visualizations cannot be done with a chart library |
| Fonts | Archivo · IBM Plex Sans · JetBrains Mono | Self-hosted via `next/font`, only the weights actually used |

No chart library, no editor bundle, no analytics that need a cookie banner.

## Numbers on this site

Everything quantified is traceable to the résumé: 90%+ extraction accuracy,
sub-200ms inference, 6 disease categories, 10+ engineered features, 8,760+
training records, +40% after 10 data points, F1 0.90 across 3 repositories,
and a 30% API response-time reduction.

Two places show a shape rather than a raw figure, and say so on the page:

- The **Rivaem benchmark** is indexed to a baseline of 100. The platform's
  absolute latency is the client's data and covered by the engagement's
  confidentiality agreement; the 30% reduction is the measured result.
- The **MedRisk pipeline** animation is labelled as a sample run on one
  representative report. The verified figures sit beside it.

`skills --projects` ranks by how many shipped projects each skill appears in —
coverage, which a reader can check — never a self-assigned percentage.

## Themes

Four, switchable from the status bar, the command palette, or `theme <name>`:

- **Gwalior Night** (default) — saffron on deep indigo, named for the city
- **Gwalior Day** — the light counterpart
- **Dracula**, **Monokai** — shipped as their authors designed them

The house themes define both the UI tokens and the Shiki syntax theme, and share
one accent: function names are painted the same saffron as the active tab, the
cursor, and every CTA.

All UI text clears WCAG AA (4.5:1) in every theme, and Gwalior Night and Gwalior
Day clear it for syntax too. Dracula and Monokai ship their authors' original
values, which fall below AA on comments — that is deliberate, since the point of
offering them is that they look like themselves.

## Layout

```
resume-source/         the résumé .docx — edit this one, then regenerate
public/                the résumé PDF, served as a real file
lib/data/resume.ts     every résumé fact, typed — nothing is hardcoded in the UI
lib/data/files.ts      the virtual file system; each entry is a real route
lib/themes.ts          Gwalior Night / Gwalior Day as Shiki themes
lib/commands.ts        the terminal's command router
lib/store.ts           Zustand: tabs, panels, theme, terminal scrollback
components/ide/        title bar, activity rail, sidebar, tabs, panel, status bar
components/viz/        the six visualizations
app/(ide)/             the editor shell and its routes
app/resume/            the plain, printable résumé
```

To change a fact anywhere on the site, edit `lib/data/resume.ts`.

## Development

```bash
npm install
npm run dev
```

```bash
npm run build && npm run start
```

## Keyboard

| Key | Does |
| --- | --- |
| `Ctrl` `K` | Command palette |
| `Ctrl` `P` | Go to file |
| `Ctrl` `Shift` `F` | Search every file |
| `Ctrl` `` ` `` | Toggle the panel |
| `Ctrl` `B` | Toggle the sidebar |

Type `help` in the terminal for the rest.

## Deploying

Push to a repository and import it on Vercel; the defaults are correct. Two
things to do before putting the link on a résumé:

1. Point a real domain at it and update `profile.site` in `lib/data/resume.ts` —
   that value drives `metadataBase`, the sitemap, and the JSON-LD.
2. Add Vercel Analytics if you want to know which commands people actually run.

## Updating the résumé

`resume-source/Krishna_Dixit_Resume.docx` is the source. Edit it there, export to
`public/Krishna_Dixit_Resume.pdf`, then update `lib/data/resume.ts` so the site
matches. `/resume` renders `resumeSkills` verbatim for exactly this reason — the
page and the download cannot drift apart.

Keep it to one page. The header block and the space above each section rule are
already tuned to make that fit; adding a line usually means reclaiming one.
