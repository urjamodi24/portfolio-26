import { MOCK_SVG } from "@/lib/mocks";
import { PROJECT_MOCK_SVG } from "@/lib/mocks-projects";
import type { MockKey } from "@/lib/content/projects";

const SVG: Record<MockKey, string> = { ...MOCK_SVG, ...PROJECT_MOCK_SVG };

const LABEL: Record<MockKey, string> = {
  chalk: "Chalkline — live whiteboard with a mind map, named cursors, a sticky note and the lesson-replay scrubber",
  coach: "AI Conversation Coach — live interview session with real-time tips and a clarity score",
  peace: "Financial Peace India — household overview with net worth, envelopes and debt snowball",
  zunoy: "Zunoy Bug Tracker — bug list with status chips and pagination",
  folio: "Folio — résumé editor with an AI rewrite suggestion and live paper preview",
  jobhunt: "Job Hunt Dashboard — example data: application counts, a trend chart, follow-ups due and the Chrome extension outbox",
  evalgate: "EvalGate — example pull request check where a low faithfulness score blocks the merge",
};

/** Product UI mock (856×560), server-rendered inline SVG so it uses the page fonts. */
export function ProductMock({ kind, className = "" }: { kind: MockKey; className?: string }) {
  return (
    <svg
      viewBox="0 0 856 560"
      role="img"
      aria-label={LABEL[kind]}
      className={`block h-auto w-full ${className}`}
      dangerouslySetInnerHTML={{ __html: `<rect width="856" height="560" fill="#151318"/>${SVG[kind]}` }}
    />
  );
}
