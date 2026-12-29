import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MochiSection } from "@/components/mochi/mochi-provider";
import { MaskLines } from "@/components/motion/primitives";
import { ReadingProgress, Toc } from "@/components/case/case-client";
import { ExplainParagraph } from "@/components/case/explain";
import { HandNote, Tag } from "@/components/ui";
import { formatDate, getPost, posts } from "@/lib/content/writing";
import { profile } from "@/lib/content/profile";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p = getPost(params.slug);
  if (!p) return {};
  return {
    title: p.title,
    description: p.dek,
    alternates: { canonical: `/writing/${p.slug}` },
    openGraph: { title: p.title, description: p.dek, type: "article", publishedTime: p.date },
  };
}

export default function ArticlePage({ params }: { params: { slug: string } }) {
  const post = getPost(params.slug);
  if (!post) notFound();
  const toc = post.body.filter((b): b is Extract<typeof b, { type: "h2" }> => b.type === "h2").map((b) => ({ id: b.id, label: b.text }));
  const others = posts.filter((p) => p.slug !== post.slug).slice(0, 2);
  const hasExplain = post.body.some((b) => b.type === "p" && b.explain);

  return (
    <MochiSection id="article" as="article" className="pb-24">
      <ReadingProgress />
      <div className="container-page pt-28">
        <Link href="/#writing" className="text-[14px] font-semibold hover:text-pink-text">← All writing</Link>
      </div>

      <div className="container-page mt-16 grid gap-12 lg:grid-cols-12">
        <aside className="hidden lg:col-span-3 lg:block">
          <div className="sticky top-28">
            <Toc items={toc} />
            {hasExplain && <HandNote className="mt-10 max-w-[220px]">Tip: select an underlined term for a plain-English explanation.</HandNote>}
          </div>
        </aside>

        <div className="lg:col-span-8 xl:col-span-7">
          <div className="flex flex-wrap items-center gap-3">
            <Tag color={post.color}>{post.tag}</Tag>
            <p className="label">{formatDate(post.date)} · {post.minutes} min read</p>
          </div>
          <h1 className="mt-6 text-balance">
            <MaskLines onLoad>{[<span key="t" className="serif-it block text-[clamp(40px,5vw,68px)] leading-[1.05]">{post.title}</span>]}</MaskLines>
          </h1>
          <p className="mt-6 text-[20px] leading-relaxed text-muted">{post.dek}</p>
          <div className="mt-8 flex items-center gap-3 border-y border-line py-5">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-[linear-gradient(135deg,rgb(var(--pink)),rgb(var(--rose)))] text-[14px] font-bold text-white">U</span>
            <div>
              <p className="text-[14px] font-semibold">{profile.name}</p>
              <p className="label">{profile.role}</p>
            </div>
          </div>

          <div className="mt-10 space-y-7 text-[18.5px] leading-[1.75] text-fg/90">
            {post.body.map((b, i) => {
              switch (b.type) {
                case "p":
                  return b.explain ? <ExplainParagraph key={i} text={b.text} term={b.explain.term} simply={b.explain.simply} /> : <p key={i}>{b.text}</p>;
                case "h2":
                  return (
                    <h2 key={i} id={b.id} className="scroll-mt-28 pt-6 text-[30px] font-bold leading-tight tracking-[-0.01em] text-fg">
                      {b.text}
                    </h2>
                  );
                case "code":
                  return (
                    <figure key={i} className="overflow-hidden rounded-[18px] border border-line bg-surface">
                      <figcaption className="label border-b border-line px-5 py-3">{b.file}</figcaption>
                      <pre className="overflow-x-auto px-5 py-4 font-mono text-[13px] leading-relaxed text-fg">
                        <code>{b.code}</code>
                      </pre>
                    </figure>
                  );
                case "note":
                  return (
                    <aside key={i} className="rounded-[18px] border border-cyan/40 bg-cyan/[0.06] px-5 py-4 text-[16px]">
                      <span className="label mb-1 block !text-cyan">Note</span>
                      {b.text}
                    </aside>
                  );
                case "list":
                  return (
                    <ul key={i} className="space-y-2">
                      {b.items.map((it) => (
                        <li key={it} className="flex gap-3">
                          <span className="text-pink-text" aria-hidden>—</span>
                          {it}
                        </li>
                      ))}
                    </ul>
                  );
              }
            })}
          </div>

          <div className="mt-20 border-t border-line pt-10">
            <p className="label">More writing</p>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {others.map((o) => (
                <li key={o.slug}>
                  <Link href={`/writing/${o.slug}`} className="card group block h-full p-6">
                    <p className="label">{formatDate(o.date)} · {o.minutes} min</p>
                    <p className="serif-it mt-3 text-[24px] leading-tight group-hover:text-pink-text">{o.title}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </MochiSection>
  );
}
