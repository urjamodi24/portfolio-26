import Image from "next/image";
import type { Project, Shot } from "@/lib/content/projects";
import { ProductMock } from "./product-mock";

// `unoptimized`: the files in /public/projects are already small WebP (24–108 KB), so converting them again
// on request only makes the first load slow.

/** Main picture for a project: the real screenshot, or the drawn mock when there isn't one. */
export function ProjectVisual({ project, wide = false, priority = false }: { project: Project; wide?: boolean; priority?: boolean }) {
  const { shots } = project;
  if (!shots) return <ProductMock kind={project.mock} />;
  const s = (wide && shots.wide) || shots.cover;
  return <Image src={s.src} alt={s.alt} width={s.w} height={s.h} unoptimized priority={priority} className="block h-auto w-full" />;
}

/** Case-study screenshots, two per row. Each opens full size, since the text in them is small. */
export function ProjectGallery({ shots }: { shots: Shot[] }) {
  return (
    <ul className="grid gap-x-6 gap-y-10 md:grid-cols-2">
      {shots.map((s) => {
        const portrait = s.h > s.w;
        return (
          <li key={s.src}>
            <figure>
              <a href={s.src} target="_blank" rel="noreferrer" className={`block overflow-hidden rounded-[20px] border border-line2 transition-colors hover:border-pink/60 ${portrait ? "bg-surface2 px-6 pt-8" : ""}`}>
                <Image
                  src={s.src}
                  alt={s.alt}
                  width={s.w}
                  height={s.h}
                  unoptimized
                  className={portrait ? "mx-auto block h-auto w-full max-w-[300px] rounded-t-[14px]" : "block h-auto w-full"}
                />
                <span className="sr-only"> (opens full size in a new tab)</span>
              </a>
              <figcaption className="mt-3 text-[15px] text-muted">{s.caption}</figcaption>
            </figure>
          </li>
        );
      })}
    </ul>
  );
}
