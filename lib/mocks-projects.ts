// Hand-written product mocks (856 × 560) in the same style as lib/mocks.ts. All data shown is example data.
const INK = "#F7F1EA", MUTED = "#ABA2B3", DIM = "#6E6676", LINE = "#2A2530", PANEL = "#1A1720";
const CYAN = "#19E3FF", OK = CYAN, PINK = "#FF2E88", SOFT = "#ABA2B3", GOLD = "#FFD86B";

type Opt = { size?: number; fill?: string; weight?: number; anchor?: "start" | "middle" | "end"; mono?: boolean };
const text = (x: number, y: number, s: string, { size = 12, fill = INK, weight = 400, anchor = "start", mono }: Opt = {}) =>
  `<text x="${x}" y="${y}" class="${mono ? "mn" : "ss"}" font-size="${size}" fill="${fill}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
const box = (x: number, y: number, w: number, h: number, fill = PANEL, stroke = LINE, r = 12) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}"/>`;
const pill = (x: number, y: number, w: number, s: string, c: string) =>
  `<rect x="${x}" y="${y}" width="${w}" height="22" rx="11" fill="${c}" fill-opacity="0.12" stroke="${c}" stroke-opacity="0.4"/>` +
  text(x + w / 2, y + 15, s, { size: 9.5, fill: c, anchor: "middle", mono: true });
const frame = (title: string) =>
  box(40, 40, 776, 480, "#121015", LINE, 14) +
  [60, 74, 88].map((x) => `<circle cx="${x}" cy="60" r="4" fill="#2E2834"/>`).join("") +
  text(428, 64, title, { size: 8, fill: DIM, anchor: "middle", mono: true }) +
  `<line x1="40" y1="80" x2="816" y2="80" stroke="#221E27"/>`;

const kpi = (i: number, label: string, value: string, c: string) => {
  const x = 60 + i * 186;
  return box(x, 142, 174, 76) + text(x + 14, 164, label, { size: 9, fill: DIM, mono: true }) + text(x + 14, 200, value, { size: 27, fill: c, weight: 600 });
};
const stage = (i: number, label: string, n: number, c: string) => {
  const y = 432 + i * 19;
  return text(76, y + 8, label, { size: 10.5, fill: MUTED }) + `<rect x="150" y="${y}" width="${n * 6}" height="9" rx="4.5" fill="${c}" fill-opacity="0.8"/>` + text(158 + n * 6, y + 8.5, String(n), { size: 9.5, fill: INK, mono: true });
};
const followUp = (i: number, role: string, days: string) => {
  const y = 272 + i * 40;
  return text(534, y, role, { size: 12, weight: 600 }) + text(534, y + 14, days, { size: 9, fill: DIM, mono: true }) +
    `<rect x="712" y="${y - 12}" width="70" height="22" rx="11" fill="none" stroke="#3A3340"/>` + text(747, y + 3, "Follow up", { size: 10, anchor: "middle", weight: 600 });
};

const jobhunt =
  frame("JOB HUNT DASHBOARD — TODAY") +
  text(60, 118, "Good morning", { size: 22, weight: 600 }) +
  pill(486, 101, 44, "7D", DIM) + pill(536, 101, 44, "30D", CYAN) + pill(586, 101, 44, "90D", DIM) +
  `<rect x="644" y="98" width="148" height="28" rx="14" fill="${CYAN}"/>` + text(718, 116, "+ Log application", { size: 11.5, fill: "#0E0D10", weight: 600, anchor: "middle" }) +
  kpi(0, "APPLIED · 30D", "42", INK) + kpi(1, "INTERVIEWS · 30D", "6", CYAN) + kpi(2, "OFFERS · 30D", "1", OK) + kpi(3, "RESPONSE RATE", "24%", INK) +
  box(60, 230, 446, 160) + text(76, 252, "Applications over time", { size: 11.5, fill: MUTED }) +
  `<path d="M76 358 C110 350 122 330 152 334 S200 312 232 318 S280 284 312 296 S362 268 396 276 S452 254 490 262 L490 374 L76 374 Z" fill="${CYAN}" fill-opacity="0.12"/>` +
  `<path d="M76 358 C110 350 122 330 152 334 S200 312 232 318 S280 284 312 296 S362 268 396 276 S452 254 490 262" fill="none" stroke="${CYAN}" stroke-width="2.5" stroke-linecap="round"/>` +
  box(518, 230, 274, 160) + text(534, 252, "Follow-ups due · 3", { size: 11.5, fill: GOLD }) +
  followUp(0, "Frontend Engineer", "APPLIED 9 DAYS AGO") + followUp(1, "SDE-1, Platform", "APPLIED 8 DAYS AGO") + followUp(2, "Full Stack Developer", "APPLIED 7 DAYS AGO") +
  box(60, 402, 446, 102) + text(76, 422, "Where every job stands", { size: 11.5, fill: MUTED }) +
  stage(0, "Applied", 42, CYAN) + stage(1, "Screening", 14, SOFT) + stage(2, "Interview", 6, PINK) + stage(3, "Offer", 1, OK) +
  box(518, 402, 274, 102, PANEL, "#19E3FF66") + text(534, 424, "CHROME EXTENSION", { size: 9, fill: CYAN, mono: true }) +
  text(534, 446, "Saved from LinkedIn", { size: 13, weight: 600 }) + text(534, 464, "Offline? It waits in the outbox and retries.", { size: 10.5, fill: MUTED }) +
  pill(534, 474, 112, "OUTBOX · 2", GOLD) + pill(654, 474, 122, "0 DUPLICATES", OK);

const metric = (i: number, name: string, score: number, bar: number | null) => {
  const y = 212 + i * 46, ok = bar === null || score >= bar, c = bar === null ? MUTED : ok ? OK : PINK;
  return text(76, y, name, { size: 12.5, weight: 500 }) +
    `<rect x="214" y="${y - 9}" width="170" height="8" rx="4" fill="#29242E"/><rect x="214" y="${y - 9}" width="${170 * score}" height="8" rx="4" fill="${c}"/>` +
    (bar === null ? "" : `<rect x="${213 + 170 * bar}" y="${y - 14}" width="2" height="18" fill="${INK}"/>`) +
    text(398, y, score.toFixed(2), { size: 12, fill: c, mono: true }) +
    text(490, y, bar === null ? "REPORT" : ok ? "PASS" : "FAIL", { size: 10, fill: c, anchor: "end", mono: true }) +
    `<line x1="76" y1="${y + 17}" x2="490" y2="${y + 17}" stroke="#221E27"/>`;
};
const step = (i: number, label: string, ok: boolean) => {
  const x = 60 + i * 186, c = ok ? OK : PINK;
  return box(x, 98, 174, 40, PANEL, ok ? LINE : PINK) + `<circle cx="${x + 20}" cy="118" r="8" fill="${c}" fill-opacity="0.18"/>` +
    text(x + 20, 122, ok ? "✓" : "✕", { size: 10.5, fill: c, weight: 600, anchor: "middle" }) + text(x + 36, 122, label, { size: 11.5, weight: 500 }) +
    (i < 3 ? `<line x1="${x + 174}" y1="118" x2="${x + 186}" y2="118" stroke="#3A3340"/>` : "");
};

const evalgate =
  frame("EVALGATE — PULL REQUEST CHECK · EXAMPLE RUN") +
  step(0, "pytest", true) + step(1, "Docker image up", true) + step(2, "50 questions", true) + step(3, "Quality gate", false) +
  box(60, 154, 446, 238) + text(76, 178, "SCORES VS THRESHOLD", { size: 9, fill: DIM, mono: true }) +
  metric(0, "Faithfulness", 0.79, 0.85) + metric(1, "Refusal accuracy", 0.94, 0.9) + metric(2, "Correctness", 0.86, null) + metric(3, "Retrieval hit", 0.93, null) +
  box(518, 154, 274, 238) + text(534, 178, "SHOULD-REFUSE CASE", { size: 9, fill: DIM, mono: true }) +
  `<rect x="534" y="192" width="242" height="54" rx="12" fill="${SOFT}" fill-opacity="0.16"/>` +
  text(548, 214, "What does the Ultimate plan", { size: 12 }) + text(548, 232, "include?", { size: 12 }) +
  box(534, 258, 242, 54, "#1F1B24", "#3A3340") + text(548, 280, "The documents don't answer", { size: 12, fill: MUTED }) + text(548, 298, "this question.", { size: 12, fill: MUTED }) +
  pill(534, 326, 128, "REFUSED · CORRECT", OK) +
  text(534, 374, "There is no Ultimate plan in the PDFs.", { size: 10.5, fill: DIM }) +
  `<rect x="60" y="408" width="732" height="92" rx="12" fill="${PINK}" fill-opacity="0.08" stroke="${PINK}" stroke-opacity="0.6"/>` +
  `<circle cx="92" cy="454" r="15" fill="${PINK}"/>` + text(92, 459, "✕", { size: 14, fill: "#0E0D10", weight: 700, anchor: "middle" }) +
  text(122, 448, "Merge blocked", { size: 17, weight: 600 }) + text(122, 470, "Faithfulness 0.79 is below the 0.85 threshold.", { size: 12, fill: MUTED }) +
  `<rect x="668" y="438" width="104" height="32" rx="16" fill="#29242E"/>` + text(720, 458, "Merge", { size: 12, fill: DIM, weight: 600, anchor: "middle" });

export const PROJECT_MOCK_SVG = { jobhunt, evalgate };
