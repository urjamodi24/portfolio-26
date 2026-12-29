import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MochiSection } from "@/components/mochi/mochi-provider";
import { MaskLines, Reveal } from "@/components/motion/primitives";
import { ProjectGallery, ProjectVisual } from "@/components/sections/project-visual";
import { Sample } from "@/components/ui";
import { CompletionSentinel, ReadingProgress, Tldr, Toc } from "@/components/case/case-client";
import { getProject, projects } from "@/lib/content/projects";
import { accentBorder, accentText } from "@/lib/content/profile";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p = getProject(params.slug);
  if (!p) return {};
  return {
    title: `${p.name} — case study`,
    description: p.caseStudy.summary,
    alternates: { canonical: `/work/${p.slug}` },
    openGraph: { title: `${p.name} — case study`, description: p.caseStudy.summary, type: "article" },
  };
}

function Label({ n, children }: { n: number; children: React.ReactNode }) {
  return (
    <p className="label !text-pink-text">
      {String(n).padStart(2, "0")} — {children}
    </p>
  );
}

export default function CaseStudyPage({ params }: { params: { slug: string } }) {
  const p = getProject(params.slug);
  if (!p) notFound();
  const cs = p.caseStudy;
  const i = projects.indexOf(p);
  // No "next" link while only one project is visible.
  const next = projects.length > 1 ? projects[(i + 1) % projects.length] : null;
  const words = p.name.split(/\s+/);
  const last = words.pop()!;

  const toc = [
    { id: "overview", label: "Overview" },
    { id: "problem", label: "Problem" },
    { id: "users", label: "Users" },
    { id: "architecture", label: "Architecture" },
    ...(cs.database.length ? [{ id: "database", label: "Database" }] : []),
    { id: "decisions", label: "Tech decisions" },
    { id: "results", label: "Results" },
    { id: "lessons", label: "Lessons" },
  ];
  const n = (id: string) => toc.findIndex((t) => t.id === id) + 1;

  return (
    <MochiSection id="case" as="article" className="pb-24">
      <ReadingProgress />
      <div className="container-page flex items-center justify-between pt-28 text-[14px]">
        <Link href="/#work" className="font-semibold hover:text-pink-text">← All work</Link>
        <p className="label hidden sm:block">Case {p.index} / 0{projects.length} — {p.name}</p>
        {next && <Link href={`/work/${next.slug}`} className="font-semibold hover:text-pink-text">Next case →</Link>}
      </div>

      <header className="container-page mt-16">
        <p className={`label ${accentText[p.color]}`}>Case study — {p.kicker}</p>
        <h1 className="mt-6">
          <MaskLines>
            {[
              <span key="a" className="caps block text-[clamp(22px,5.7vw,82px)]">{words.join(" ")}</span>,
              <span key="b" className={`serif-it block text-[clamp(56px,13.9vw,200px)] leading-[0.95] ${accentText[p.color]}`}>{last}.</span>,
            ]}
          </MaskLines>
        </h1>
        <p className="serif-it ml-auto mt-4 max-w-[560px] text-right text-[clamp(22px,2.2vw,30px)] leading-snug">{cs.summary}</p>

        <dl className="mt-14 grid grid-cols-2 gap-6 border-y border-line py-7 md:grid-cols-5">
          {[
            ["Role", p.role],
            ["Timeline", p.timeline.includes(p.year) ? p.timeline : `${p.timeline} · ${p.year}`],
            ["Team", p.team],
            ["Stack", p.stack.join(" · ")],
            ["Status", p.status],
          ].map(([k, v]) => (
            <div key={k}>
              <dt className="label">{k}</dt>
              <dd className="mt-2 text-[15px] font-medium">{v}</dd>
            </div>
          ))}
        </dl>
      </header>

      <Reveal className="container-page mt-14">
        <div className={`overflow-hidden rounded-card border bg-surface p-3 md:p-5 ${accentBorder[p.color]}`}>
          <div className="overflow-hidden rounded-[20px]">
            <ProjectVisual project={p} wide priority />
          </div>
        </div>
      </Reveal>

      {p.shots && (
        <section className="container-page mt-16" aria-labelledby="screens-title">
          <h2 id="screens-title" className="mb-6 text-[clamp(24px,2.4vw,32px)] font-semibold tracking-[-0.02em]">A closer look</h2>
          <ProjectGallery shots={p.shots.gallery} />
        </section>
      )}

      <div className="container-page mt-24 grid gap-16 lg:grid-cols-12">
        <div className="hidden lg:col-span-4 lg:block xl:col-span-3">
          <div className="sticky top-28">
            <Toc items={toc} />
            <Tldr tldr={cs.tldr} />
          </div>
        </div>

        <div className="space-y-28 lg:col-span-8 xl:col-span-9 xl:pl-10">
          <div className="lg:hidden">
            <Tldr tldr={cs.tldr} />
          </div>

          <section id="overview" className="scroll-mt-28">
            <Label n={n("overview")}>Overview</Label>
            {cs.overview.split("\n\n").map((para) => (
              <p key={para} className="mt-6 text-[clamp(22px,2.4vw,34px)] leading-[1.35] tracking-[-0.01em]">{para}</p>
            ))}
          </section>

          <section id="problem" className="scroll-mt-28">
            <Label n={n("problem")}>Problem</Label>
            <blockquote className="serif-it mt-6 text-[clamp(32px,3.6vw,52px)] leading-[1.1]">“{cs.problem.quote}”</blockquote>
            <p className="label mt-4">— {cs.problem.who}</p>
            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {cs.problem.stats.map((s) => (
                <Reveal key={s.label} className="card p-6">
                  <p className={`serif-it text-[52px] leading-none ${accentText[p.color]}`}>
                    {s.value}
                    {s.sample && <Sample />}
                  </p>
                  <p className="mt-4 text-[14px] text-muted">{s.label}</p>
                </Reveal>
              ))}
            </div>
          </section>

          <section id="users" className="scroll-mt-28">
            <Label n={n("users")}>Users</Label>
            <h2 className="serif-it mt-4 text-[clamp(28px,3vw,40px)]">{cs.usersHeading ?? "Three people, one job to be done."}</h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {cs.users.map((u, k) => (
                <Reveal key={u.name} className="card p-6">
                  <span className={`serif-it grid h-12 w-12 place-items-center rounded-full bg-line text-[24px] ${accentText[(["pink", "cyan", "neutral"] as const)[k % 3]]}`}>{"ABC"[k]}</span>
                  <h3 className="mt-6 text-[19px] font-bold">{u.name}</h3>
                  <p className="label mt-4">Goal</p>
                  <p className="text-[14.5px] text-muted">{u.goal}</p>
                  <p className="label mt-3">Pain</p>
                  <p className="text-[14.5px] text-muted">{u.pain}</p>
                </Reveal>
              ))}
            </div>
          </section>

          <section id="architecture" className="scroll-mt-28">
            <Label n={n("architecture")}>Architecture</Label>
            <h2 className="serif-it mt-4 text-[clamp(28px,3vw,40px)]">How the pieces talk.</h2>
            <ol className="mt-8 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {cs.architecture.map((b, k) => (
                <Reveal as="li" key={b.title} className={`relative rounded-[20px] border bg-surface p-5 ${b.hot ? "border-pink/60" : "border-line2"}`}>
                  <span className="label">{String(k + 1).padStart(2, "0")}</span>
                  <h3 className={`mt-2 text-[17px] font-bold ${b.hot ? "text-pink-text" : ""}`}>{b.title}</h3>
                  <ul className="mt-3 space-y-1">
                    {b.lines.map((l) => (
                      <li key={l} className="font-mono text-[12px] uppercase tracking-[0.04em] text-muted">{l}</li>
                    ))}
                  </ul>
                </Reveal>
              ))}
            </ol>
            <p className="label mt-5 !normal-case !tracking-normal text-[12px]">{cs.architectureNote}</p>
          </section>

          {cs.database.length > 0 && (
            <section id="database" className="scroll-mt-28">
              <Label n={n("database")}>Database</Label>
              <h2 className="serif-it mt-4 text-[clamp(28px,3vw,40px)]">Data before pixels.</h2>
              <div className="mt-8 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                {cs.database.map((t) => (
                  <div key={t.table} className="overflow-hidden rounded-[18px] border border-line2 bg-surface">
                    <p className="border-b border-line2 bg-surface2 px-4 py-3 font-mono text-[12px] font-semibold uppercase">{t.table}</p>
                    <ul className="space-y-2 px-4 py-4">
                      {t.cols.map((c) => (
                        <li key={c} className={`font-mono text-[12px] uppercase ${c.includes("PK") ? "text-pink-text" : c.includes("→") ? "text-cyan" : "text-muted"}`}>{c}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          )}

          <section id="decisions" className="scroll-mt-28">
            <Label n={n("decisions")}>Tech decisions</Label>
            <h2 className="serif-it mt-4 text-[clamp(28px,3vw,40px)]">Every choice had a cost. Here&apos;s what I paid.</h2>
            <div className="mt-8 overflow-x-auto">
              <table className="w-full min-w-[620px] text-left">
                <thead>
                  <tr className="border-b border-line2">
                    {["Decision", "Why", "Trade-off"].map((h) => (
                      <th key={h} scope="col" className="label pb-3 font-normal">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {cs.decisions.map((d) => (
                    <tr key={d.decision} className="border-b border-line">
                      <td className="py-5 pr-6 text-[16px] font-bold">{d.decision}</td>
                      <td className="py-5 pr-6 text-[15px] text-muted">{d.why}</td>
                      <td className="py-5 text-[15px] text-muted">{d.tradeoff}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section id="results" className="scroll-mt-28">
            <Label n={n("results")}>Results</Label>
            <div className="mt-8 grid grid-cols-2 gap-8 2xl:grid-cols-4">
              {cs.results.map((r, k) => (
                <div key={r.label} className="border-t border-line2 pt-5">
                  <p className={`serif-it text-[clamp(38px,4.2vw,60px)] leading-none ${k === 0 ? accentText[p.color] : ""}`}>
                    {r.value}
                    {r.sample && <Sample />}
                  </p>
                  <p className="label mt-3">{r.label}</p>
                </div>
              ))}
            </div>
            {cs.results.some((r) => r.sample) && <p className="label mt-6">* Sample figures — placeholders until measured</p>}
          </section>

          <section id="lessons" className="scroll-mt-28">
            <Label n={n("lessons")}>Lessons learned</Label>
            <ol className="mt-8 space-y-7">
              {cs.lessons.map((l, k) => (
                <li key={l.title} className="flex gap-5">
                  <span className="serif-it text-[40px] leading-none text-pink-text">{k + 1}.</span>
                  <div>
                    <h3 className="text-[20px] font-bold">{l.title}</h3>
                    <p className="mt-1 text-[16px] text-muted">{l.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <CompletionSentinel />
        </div>
      </div>

      {next && (
        <Link href={`/work/${next.slug}`} className="container-page group mt-28 block border-t border-line2 pt-10" data-cursor="media" data-cursor-label="Next">
          <p className={`label ${accentText[next.color]}`}>Next case — {next.index} / 0{projects.length}</p>
          <p className="mt-6">
            <span className="caps block text-[clamp(26px,6vw,86px)] transition-colors group-hover:text-pink">{next.name.split(" ").slice(0, -1).join(" ") || next.name}</span>
            <span className={`serif-it text-[clamp(56px,7.6vw,110px)] leading-none ${accentText[next.color]}`}>{next.name.split(" ").slice(-1)} →</span>
          </p>
        </Link>
      )}
    </MochiSection>
  );
}
