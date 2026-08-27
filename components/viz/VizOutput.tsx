import type { VizKey } from "@/lib/data/files";

import ForecastChart from "./ForecastChart";
import MedRiskPipeline from "./MedRiskPipeline";
import SemanticDiff from "./SemanticDiff";
import SkillGraph from "./SkillGraph";
import { AchievementsBoard, BenchmarkBars, ContactCard, EducationCard } from "./Panels";

/**
 * Imported directly rather than through next/dynamic. These are small,
 * hand-authored components — no chart library — so lazy loading them buys a
 * couple of kilobytes and costs a Suspense boundary whose streamed content
 * does not always get swapped into place. Server-rendered output that is
 * actually in the HTML is worth more than the saving.
 */
const MAP: Record<VizKey, React.ComponentType> = {
  pipeline: MedRiskPipeline,
  forecast: ForecastChart,
  "semantic-diff": SemanticDiff,
  skills: SkillGraph,
  tests: AchievementsBoard,
  benchmark: BenchmarkBars,
  education: EducationCard,
  contact: ContactCard,
};

export default function VizOutput({ viz }: { viz: VizKey }) {
  const Component = MAP[viz];
  if (!Component) return null;

  return (
    <section className="out" aria-label="Output">
      <div className="out-head">
        <span className="dot" aria-hidden="true" />
        Output — interactive
      </div>
      <div className="out-body">
        <Component />
      </div>
    </section>
  );
}
