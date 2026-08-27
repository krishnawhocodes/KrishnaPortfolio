"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

import { getFile } from "@/lib/data/files";
import { useIde } from "@/lib/store";
import { CodeIcon, EyeIcon, FileBadge } from "@/components/icons";

export default function TabStrip() {
  const pathname = usePathname();
  const router = useRouter();

  const tabs = useIde((s) => s.tabs);
  const closeTab = useIde((s) => s.closeTab);
  const showSource = useIde((s) => s.showSource);
  const toggleSource = useIde((s) => s.toggleSource);

  const current = getFile(pathname);
  const isDoc = current?.kind === "markdown";
  const sourceOn = !!showSource[pathname];

  return (
    <div className="tabstrip" role="tablist" aria-label="Open editors">
      {tabs.map((route) => {
        const f = getFile(route);
        if (!f) return null;
        const active = route === pathname;
        return (
          <Link
            key={route}
            href={route}
            role="tab"
            aria-selected={active}
            className="tab"
          >
            <FileBadge lang={f.lang} />
            <span>{f.name}</span>
            <span
              className="tab-close"
              role="button"
              tabIndex={-1}
              aria-label={"Close " + f.name}
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                const next = closeTab(route, pathname);
                if (next) router.push(next);
              }}
            >
              ×
            </span>
          </Link>
        );
      })}

      {isDoc && (
        <div className="tab-actions">
          <button
            className="tab-action"
            aria-pressed={sourceOn}
            title={sourceOn ? "Show preview" : "Show source"}
            aria-label={sourceOn ? "Show preview" : "Show source"}
            onClick={() => toggleSource(pathname)}
          >
            {sourceOn ? <EyeIcon /> : <CodeIcon />}
          </button>
        </div>
      )}
    </div>
  );
}
