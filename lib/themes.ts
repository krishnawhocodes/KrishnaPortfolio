import type { ThemeRegistrationRaw } from "shiki";

/**
 * Gwalior Night / Gwalior Day — the house themes.
 *
 * The accent that paints the active tab, the cursor, and every CTA is the
 * same hue that paints function names. That is what makes a screenshot of
 * the editor and a screenshot of the UI look like one product.
 */

export const gwaliorNight: ThemeRegistrationRaw = {
  name: "gwalior-night",
  type: "dark",
  colors: {
    "editor.background": "#0B0F1A",
    "editor.foreground": "#CDD5E1",
  },
  settings: [
    { settings: { background: "#0B0F1A", foreground: "#CDD5E1" } },
    {
      scope: ["comment", "punctuation.definition.comment", "string.comment"],
      settings: { foreground: "#737F9B", fontStyle: "italic" },
    },
    {
      scope: [
        "string",
        "string.quoted",
        "string.template",
        "constant.other.symbol",
        "meta.embedded.assembly",
      ],
      settings: { foreground: "#7FBF9B" },
    },
    {
      scope: [
        "constant.numeric",
        "constant.language",
        "constant.character",
        "constant.other",
        "keyword.other.unit",
        "support.constant",
      ],
      settings: { foreground: "#F27D72" },
    },
    {
      scope: [
        "keyword",
        "keyword.control",
        "keyword.operator.new",
        "keyword.operator.expression",
        "keyword.operator.logical",
        "storage",
        "storage.type",
        "storage.modifier",
        "variable.language.this",
        "variable.language.self",
      ],
      settings: { foreground: "#B085F5" },
    },
    {
      scope: [
        "entity.name.function",
        "support.function",
        "meta.function-call.generic",
        "meta.function-call",
        "variable.function",
        "entity.name.function.decorator",
        "meta.decorator",
      ],
      settings: { foreground: "#F2A03D" },
    },
    {
      scope: [
        "entity.name.type",
        "entity.name.class",
        "entity.name.namespace",
        "entity.other.inherited-class",
        "support.type",
        "support.class",
        "storage.type.annotation",
      ],
      settings: { foreground: "#5FB8C4" },
    },
    {
      scope: ["entity.name.tag", "punctuation.definition.tag"],
      settings: { foreground: "#B085F5" },
    },
    {
      scope: ["entity.other.attribute-name", "meta.attribute"],
      settings: { foreground: "#F2A03D" },
    },
    {
      scope: [
        "support.type.property-name",
        "meta.object-literal.key",
        "variable.other.property",
        "meta.structure.dictionary.key",
      ],
      settings: { foreground: "#5FB8C4" },
    },
    {
      scope: ["variable.parameter", "meta.parameter"],
      settings: { foreground: "#C3CDDC" },
    },
    {
      scope: [
        "variable",
        "variable.other",
        "meta.definition.variable.name",
        "support.variable",
      ],
      settings: { foreground: "#CDD5E1" },
    },
    {
      scope: [
        "punctuation",
        "meta.brace",
        "keyword.operator",
        "punctuation.separator",
        "punctuation.terminator",
      ],
      settings: { foreground: "#7A86A0" },
    },
    { scope: ["markup.heading", "entity.name.section"], settings: { foreground: "#F2A03D", fontStyle: "bold" } },
    { scope: ["markup.bold"], settings: { foreground: "#CDD5E1", fontStyle: "bold" } },
    { scope: ["markup.italic"], settings: { foreground: "#CDD5E1", fontStyle: "italic" } },
    { scope: ["markup.inline.raw", "markup.raw"], settings: { foreground: "#7FBF9B" } },
    { scope: ["markup.underline.link", "string.other.link"], settings: { foreground: "#5FB8C4" } },
    { scope: ["markup.list", "punctuation.definition.list"], settings: { foreground: "#F27D72" } },
    { scope: ["invalid", "invalid.illegal"], settings: { foreground: "#F27D72" } },
  ],
};

export const gwaliorDay: ThemeRegistrationRaw = {
  name: "gwalior-day",
  type: "light",
  colors: {
    "editor.background": "#F7F8FA",
    "editor.foreground": "#1B2233",
  },
  settings: [
    { settings: { background: "#F7F8FA", foreground: "#1B2233" } },
    {
      scope: ["comment", "punctuation.definition.comment", "string.comment"],
      settings: { foreground: "#616C82", fontStyle: "italic" },
    },
    {
      scope: [
        "string",
        "string.quoted",
        "string.template",
        "constant.other.symbol",
        "meta.embedded.assembly",
      ],
      settings: { foreground: "#1F6B4C" },
    },
    {
      scope: [
        "constant.numeric",
        "constant.language",
        "constant.character",
        "constant.other",
        "keyword.other.unit",
        "support.constant",
      ],
      settings: { foreground: "#B23227" },
    },
    {
      scope: [
        "keyword",
        "keyword.control",
        "keyword.operator.new",
        "keyword.operator.expression",
        "keyword.operator.logical",
        "storage",
        "storage.type",
        "storage.modifier",
        "variable.language.this",
        "variable.language.self",
      ],
      settings: { foreground: "#6D34AC" },
    },
    {
      scope: [
        "entity.name.function",
        "support.function",
        "meta.function-call.generic",
        "meta.function-call",
        "variable.function",
        "entity.name.function.decorator",
        "meta.decorator",
      ],
      settings: { foreground: "#9A5106" },
    },
    {
      scope: [
        "entity.name.type",
        "entity.name.class",
        "entity.name.namespace",
        "entity.other.inherited-class",
        "support.type",
        "support.class",
        "storage.type.annotation",
      ],
      settings: { foreground: "#0B6379" },
    },
    {
      scope: ["entity.name.tag", "punctuation.definition.tag"],
      settings: { foreground: "#6D34AC" },
    },
    {
      scope: ["entity.other.attribute-name", "meta.attribute"],
      settings: { foreground: "#9A5106" },
    },
    {
      scope: [
        "support.type.property-name",
        "meta.object-literal.key",
        "variable.other.property",
        "meta.structure.dictionary.key",
      ],
      settings: { foreground: "#0B6379" },
    },
    {
      scope: ["variable.parameter", "meta.parameter"],
      settings: { foreground: "#3A4459" },
    },
    {
      scope: [
        "variable",
        "variable.other",
        "meta.definition.variable.name",
        "support.variable",
      ],
      settings: { foreground: "#1B2233" },
    },
    {
      scope: [
        "punctuation",
        "meta.brace",
        "keyword.operator",
        "punctuation.separator",
        "punctuation.terminator",
      ],
      settings: { foreground: "#5C6879" },
    },
    { scope: ["markup.heading", "entity.name.section"], settings: { foreground: "#9A5106", fontStyle: "bold" } },
    { scope: ["markup.bold"], settings: { foreground: "#1B2233", fontStyle: "bold" } },
    { scope: ["markup.italic"], settings: { foreground: "#1B2233", fontStyle: "italic" } },
    { scope: ["markup.inline.raw", "markup.raw"], settings: { foreground: "#1F6B4C" } },
    { scope: ["markup.underline.link", "string.other.link"], settings: { foreground: "#0B6379" } },
    { scope: ["markup.list", "punctuation.definition.list"], settings: { foreground: "#B23227" } },
    { scope: ["invalid", "invalid.illegal"], settings: { foreground: "#B23227" } },
  ],
};

/** Theme ids in the order the picker shows them. */
export const THEME_IDS = [
  "gwalior-night",
  "gwalior-day",
  "dracula",
  "monokai",
] as const;

export type ThemeId = (typeof THEME_IDS)[number];

export const THEMES: readonly { id: ThemeId; label: string; type: "dark" | "light" }[] = [
  { id: "gwalior-night", label: "Gwalior Night", type: "dark" },
  { id: "gwalior-day", label: "Gwalior Day", type: "light" },
  { id: "dracula", label: "Dracula", type: "dark" },
  { id: "monokai", label: "Monokai", type: "dark" },
];

export const DEFAULT_THEME: ThemeId = "gwalior-night";
