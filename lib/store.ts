"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

import { DEFAULT_THEME, type ThemeId } from "./themes";

export type ActivityView = "explorer" | "search" | "scm" | "run" | "extensions";
export type PanelTab = "terminal" | "problems" | "output" | "tests";
export type PaletteMode = "commands" | "files" | null;

/** A rendered terminal line. Blocks are drawn by the Terminal component. */
export type TermLine =
  | { t: "in"; text: string }
  | { t: "out"; text: string; tone?: "dim" | "accent" | "good" | "err" }
  | { t: "gap" }
  | { t: "block"; block: "neofetch" | "help" | "skills" | "tests" | "gitlog" | "bench" };

export const BOOT_LINES: TermLine[] = [
  { t: "out", text: "kd-code 1.0.0 — workspace: krishna-dixit", tone: "dim" },
  { t: "out", text: "Type a command, or tap one below. 'help' lists everything.", tone: "dim" },
  { t: "gap" },
  { t: "in", text: "whoami" },
  {
    t: "out",
    text: "Krishna Dixit — Lead Software Developer, most recently at Rivaem Technologies.",
  },
  {
    t: "out",
    text: "B.Tech CSE at MITS Gwalior (8.0/10), graduating May 2027. Seeking SDE roles.",
  },
  {
    t: "out",
    text: "Shipped: MedRisk AI, Scan & Save, SAGIT. Winner, IKIGAI National Hackathon 2026.",
  },
  { t: "gap" },
];

interface IdeState {
  tabs: string[];
  activity: ActivityView;
  sidebarOpen: boolean;
  panelOpen: boolean;
  panelTab: PanelTab;
  theme: ThemeId;
  palette: PaletteMode;
  reader: boolean;
  /** Markdown files can show source instead of the rendered preview. */
  showSource: Record<string, boolean>;
  lines: TermLine[];
  history: string[];
  coachSeen: boolean;
  toastSeen: boolean;
  hydrated: boolean;

  openTab: (route: string) => void;
  closeTab: (route: string, current: string) => string | null;
  setActivity: (v: ActivityView) => void;
  toggleActivity: (v: ActivityView) => void;
  setSidebar: (open: boolean) => void;
  setPanel: (open: boolean) => void;
  setPanelTab: (t: PanelTab) => void;
  openPanel: (t: PanelTab) => void;
  setTheme: (t: ThemeId) => void;
  setPalette: (p: PaletteMode) => void;
  setReader: (v: boolean) => void;
  toggleSource: (route: string) => void;
  pushLines: (l: TermLine[]) => void;
  clearTerm: () => void;
  pushHistory: (cmd: string) => void;
  dismissCoach: () => void;
  dismissToast: () => void;
  setHydrated: () => void;
}

export const useIde = create<IdeState>()(
  persist(
    (set, get) => ({
      tabs: ["/"],
      activity: "explorer",
      sidebarOpen: true,
      panelOpen: true,
      panelTab: "terminal",
      theme: DEFAULT_THEME,
      palette: null,
      reader: false,
      showSource: {},
      lines: BOOT_LINES,
      history: [],
      coachSeen: false,
      toastSeen: false,
      hydrated: false,

      openTab: (route) =>
        set((s) => (s.tabs.includes(route) ? s : { tabs: [...s.tabs, route] })),

      closeTab: (route, current) => {
        const { tabs } = get();
        const i = tabs.indexOf(route);
        if (i === -1) return null;
        const next = tabs.filter((t) => t !== route);
        set({ tabs: next.length ? next : ["/"] });
        if (route !== current) return null;
        // Focus the neighbour the way an editor does: left, else right, else root.
        return next[i - 1] ?? next[i] ?? "/";
      },

      setActivity: (activity) => set({ activity, sidebarOpen: true }),
      toggleActivity: (v) =>
        set((s) =>
          s.activity === v && s.sidebarOpen
            ? { sidebarOpen: false }
            : { activity: v, sidebarOpen: true }
        ),
      setSidebar: (sidebarOpen) => set({ sidebarOpen }),
      setPanel: (panelOpen) => set({ panelOpen }),
      setPanelTab: (panelTab) => set({ panelTab }),
      openPanel: (panelTab) => set({ panelTab, panelOpen: true }),
      setTheme: (theme) => set({ theme }),
      setPalette: (palette) => set({ palette }),
      setReader: (reader) => set({ reader }),

      toggleSource: (route) =>
        set((s) => ({ showSource: { ...s.showSource, [route]: !s.showSource[route] } })),

      pushLines: (l) => set((s) => ({ lines: [...s.lines, ...l] })),
      clearTerm: () => set({ lines: [] }),
      pushHistory: (cmd) =>
        set((s) => ({ history: [...s.history.filter((c) => c !== cmd), cmd].slice(-40) })),

      dismissCoach: () => set({ coachSeen: true }),
      dismissToast: () => set({ toastSeen: true }),
      setHydrated: () => set({ hydrated: true }),
    }),
    {
      name: "kd-code",
      storage: createJSONStorage(() => localStorage),
      // Terminal scrollback and open tabs are per-visit; preferences persist.
      partialize: (s) => ({
        theme: s.theme,
        coachSeen: s.coachSeen,
        toastSeen: s.toastSeen,
        sidebarOpen: s.sidebarOpen,
        panelOpen: s.panelOpen,
      }),
      onRehydrateStorage: () => (state) => state?.setHydrated(),
    }
  )
);
