"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";

import { getFile } from "@/lib/data/files";
import { useIde } from "@/lib/store";

import ActivityBar from "./ActivityBar";
import CoachMark from "./CoachMark";
import CommandPalette from "./CommandPalette";
import HireToast from "./HireToast";
import PanelDock from "./PanelDock";
import Sidebar from "./Sidebar";
import StatusBar from "./StatusBar";
import TabStrip from "./TabStrip";
import TitleBar from "./TitleBar";

const MIN_PANEL = 120;
const MAX_PANEL = 560;

export default function IdeShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();

  const theme = useIde((s) => s.theme);
  const sidebarOpen = useIde((s) => s.sidebarOpen);
  const panelOpen = useIde((s) => s.panelOpen);
  const openTab = useIde((s) => s.openTab);
  const setPalette = useIde((s) => s.setPalette);
  const setPanel = useIde((s) => s.setPanel);
  const setSidebar = useIde((s) => s.setSidebar);
  const setActivity = useIde((s) => s.setActivity);

  const [panelH, setPanelH] = useState(236);
  const dragging = useRef(false);

  const file = getFile(pathname);

  /* Keep the tab strip in step with the URL — a deep link opens its tab. */
  useEffect(() => {
    if (getFile(pathname)) openTab(pathname);
  }, [pathname, openTab]);

  /* Theme lives on <html> so the pre-paint script and React agree. */
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  /* On a phone the sidebar is a sheet and the panel is full-screen, so both
     would cover the README on arrival. Desktop preferences still persist. */
  useEffect(() => {
    if (window.matchMedia("(max-width: 900px)").matches) {
      setSidebar(false);
      setPanel(false);
    }
  }, [setSidebar, setPanel]);

  /* Editor keybindings. */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const mod = e.ctrlKey || e.metaKey;
      if (!mod) {
        if (e.key === "Escape") setPalette(null);
        return;
      }
      const k = e.key.toLowerCase();

      if (k === "k") {
        e.preventDefault();
        setPalette("commands");
      } else if (k === "p") {
        e.preventDefault();
        setPalette(e.shiftKey ? "commands" : "files");
      } else if (k === "f" && e.shiftKey) {
        e.preventDefault();
        setActivity("search");
      } else if (k === "b") {
        e.preventDefault();
        setSidebar(!useIde.getState().sidebarOpen);
      } else if (e.key === "`") {
        e.preventDefault();
        setPanel(!useIde.getState().panelOpen);
      } else if (k === "j") {
        e.preventDefault();
        setPanel(!useIde.getState().panelOpen);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setPalette, setPanel, setSidebar, setActivity]);

  /* Panel resize. */
  const startDrag = useCallback((e: React.PointerEvent) => {
    dragging.current = true;
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  }, []);

  const onDrag = useCallback((e: React.PointerEvent) => {
    if (!dragging.current) return;
    const next = window.innerHeight - e.clientY - 26;
    setPanelH(Math.min(MAX_PANEL, Math.max(MIN_PANEL, next)));
  }, []);

  const endDrag = useCallback((e: React.PointerEvent) => {
    dragging.current = false;
    (e.target as HTMLElement).releasePointerCapture(e.pointerId);
  }, []);

  const crumbs = file ? file.path.split("/") : [];

  return (
    <div className="shell">
      <TitleBar file={file} />

      <div className="shell-mid" data-sidebar={sidebarOpen ? "open" : "closed"}>
        <ActivityBar />
        {sidebarOpen && (
          <>
            <div
              className="sheet-backdrop"
              onClick={() => setSidebar(false)}
              aria-hidden="true"
            />
            <Sidebar />
          </>
        )}

        <div className="editor">
          <TabStrip />

          {crumbs.length > 0 && (
            <nav className="crumbs no-mobile" aria-label="Breadcrumb">
              {crumbs.map((c, i) => (
                <span key={c + i}>
                  {i > 0 && <b> › </b>}
                  <span style={{ color: i === crumbs.length - 1 ? "var(--dim)" : undefined }}>
                    {c}
                  </span>
                </span>
              ))}
            </nav>
          )}

          <div className="editor-scroll" id="editor-scroll">
            {children}
          </div>

          {panelOpen && (
            <div
              className="panel-grip no-mobile"
              onPointerDown={startDrag}
              onPointerMove={onDrag}
              onPointerUp={endDrag}
              role="separator"
              aria-orientation="horizontal"
              aria-label="Resize panel"
            />
          )}
          <PanelDock height={panelH} onNavigate={router.push} />
        </div>
      </div>

      <StatusBar file={file} />
      <CommandPalette />
      <CoachMark />
      <HireToast />
    </div>
  );
}
