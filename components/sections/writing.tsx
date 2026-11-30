import Link from "next/link";
import { MochiSection } from "@/components/mochi/mochi-provider";
import { MaskLines, Reveal } from "@/components/motion/primitives";
import { SectionHeader, Tag } from "@/components/ui";
import { formatDate, posts } from "@/lib/content/writing";

export function Writing() {
  const featured = posts.find((p) => p.featured) ?? posts[0];
  const rest = posts.filter((p) => p !== featured);
  return (
    <MochiSection id="writing" anchor="writing" className="container-page py-16 md:py-24" aria-labelledby="writing-title">
      <SectionHeader n="06" label="Writing" right={`${posts.length} essays`} />
      <h2 id="writing-title" className="mt-12 flex flex-wrap items-baseline gap-x-6">
        <MaskLines className="contents">{[<span key="a" className="caps text-[clamp(36px,6.9vw,100px)]">Notes on</span>]}</MaskLines>
        <MaskLines delay={0.1} className="contents">{[<span key="b" className="serif-it text-[clamp(56px,7.6vw,110px)] leading-none text-pink">the web.</span>]}</MaskLines>
      </h2>

      <div className="mt-16 grid gap-8 lg:grid-cols-12">
        <Reveal className="lg:col-span-7">
          <Link href={`/writing/${featured.slug}`} className="card group block overflow-hidden p-3" data-cursor="media" data-cursor-label="Read">
            <div className="relative aspect-[16/8] overflow-hidden rounded-[20px] bg-deep">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_40%,rgb(var(--pink)/0.35),transparent_60%)]" />
              <svg viewBox="0 0 720 360" className="absolute inset-0 h-full w-full transition-transform duration-700 ease-out-expo group-hover:scale-105" aria-hidden>
                {Array.from({ length: 14 }, (_, k) => (
                  <circle key={k} cx="500" cy="150" r={20 + k * 22} fill="none" stroke="rgb(var(--fg))" opacity={0.22 - k * 0.014} />
                ))}
                {Array.from({ length: 8 }, (_, k) => (
                  <rect key={k} x={70 + k * 30} y={190 - k * 18} width="18" height={100 + k * 18} rx="4" fill="rgb(var(--fg))" opacity={0.05 + k * 0.02} />
                ))}
              </svg>
              <span className="label absolute left-5 top-5 !text-pink">Featured</span>
            </div>
            <div className="p-5 md:p-7">
              <p className="label">{formatDate(featured.date)} · {featured.tag} · {featured.minutes} min read</p>
              <h3 className="serif-it mt-4 text-[clamp(28px,3vw,40px)] leading-[1.1] group-hover:text-pink">{featured.title}</h3>
              <p className="mt-4 max-w-[520px] text-[15.5px] text-muted">{featured.dek}</p>
            </div>
          </Link>
        </Reveal>

        <ol className="lg:col-span-5">
          {rest.map((p, i) => (
            <Reveal as="li" key={p.slug} delay={i * 0.06}>
              <Link href={`/writing/${p.slug}`} className="group relative block border-t border-line py-7">
                <span className="absolute -top-px left-0 h-0.5 w-0 bg-pink transition-all duration-500 ease-out-expo group-hover:w-full" />
                <div className="flex items-center justify-between">
                  <p className="label">{formatDate(p.date)}</p>
                  <Tag color={p.color}>{p.tag}</Tag>
                </div>
                <h3 className="mt-4 text-[22px] font-bold leading-snug transition-colors group-hover:text-pink">{p.title}</h3>
                <p className="mt-2 text-[14.5px] text-muted">{p.dek}</p>
                <p className="label mt-3">{p.minutes} min read →</p>
              </Link>
            </Reveal>
          ))}
        </ol>
      </div>
    </MochiSection>
  );
}
