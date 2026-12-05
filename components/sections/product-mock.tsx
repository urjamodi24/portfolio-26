import { MOCK_SVG } from "@/lib/mocks";
import type { MockKey } from "@/lib/content/projects";

const LABEL: Record<MockKey, string> = {
  chalk: "Chalkline — live whiteboard with a mind map, named cursors, a sticky note and the lesson-replay scrubber",
  coach: "AI Conversation Coach — live interview session with real-time tips and a clarity score",
  peace: "Financial Peace India — household overview with net worth, envelopes and debt snowball",
  zunoy: "Zunoy Bug Tracker — bug list with status chips and pagination",
  folio: "Folio — résumé editor with an AI rewrite suggestion and live paper preview",
};

/** Product UI mock (856×560), server-rendered inline SVG so it uses the page fonts. */
export function ProductMock({ kind, className = "" }: { kind: MockKey; className?: string }) {
  return (
    <svg
      viewBox="0 0 856 560"
      role="img"
      aria-label={LABEL[kind]}
      className={`block h-auto w-full ${className}`}
      dangerouslySetInnerHTML={{ __html: `<rect width="856" height="560" fill="#151318"/>${MOCK_SVG[kind]}` }}
    />
  );
}
