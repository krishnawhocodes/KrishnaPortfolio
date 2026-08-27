"use client";

import { commits, certifications, problems } from "@/lib/data/resume";
import { useIde, type ActivityView } from "@/lib/store";
import {
  BlocksIcon,
  BranchIcon,
  FilesIcon,
  PlayIcon,
  SearchIcon,
} from "@/components/icons";

const ITEMS: {
  id: ActivityView;
  label: string;
  Icon: typeof FilesIcon;
  badge?: string;
}[] = [
  { id: "explorer", label: "Explorer", Icon: FilesIcon },
  { id: "search", label: "Search", Icon: SearchIcon },
  { id: "scm", label: "Source Control", Icon: BranchIcon, badge: String(commits.length) },
  { id: "run", label: "Run and Debug", Icon: PlayIcon, badge: String(problems.length) },
  {
    id: "extensions",
    label: "Extensions",
    Icon: BlocksIcon,
    badge: String(certifications.length),
  },
];

export default function ActivityBar() {
  const activity = useIde((s) => s.activity);
  const sidebarOpen = useIde((s) => s.sidebarOpen);
  const toggleActivity = useIde((s) => s.toggleActivity);

  return (
    <nav className="activity" aria-label="Primary">
      {ITEMS.map(({ id, label, Icon, badge }) => {
        const selected = activity === id && sidebarOpen;
        return (
          <button
            key={id}
            className="act"
            aria-selected={selected}
            aria-label={label}
            title={label}
            role="tab"
            onClick={() => toggleActivity(id)}
          >
            <Icon />
            {badge && <span className="act-badge">{badge}</span>}
          </button>
        );
      })}
      <div className="act-spacer" />
    </nav>
  );
}
