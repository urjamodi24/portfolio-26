"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { MochiSection } from "@/components/mochi/mochi-provider";
import { MaskLines, Reveal } from "@/components/motion/primitives";
import { SectionHeader, TextLink } from "@/components/ui";

const lazy = (name: "NeuralField" | "PromptToUI" | "MagneticType" | "TokenStream" | "SpringLab") =>
  dynamic(() => import("@/components/lab/experiments").then((mod) => mod[name]), {
    ssr: false,
    loading: () => <div className="h-full min-h-[260px] animate-pulse rounded-[20px] bg-deep" />,
  });

/** Mounts its children only once the box is near the viewport, so no Lab JS downloads or runs on first load. */
function WhenVisible({ children, className }: { children: React.ReactNode; className: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShow(true);
          io.disconnect();
        }
      },
      { rootMargin: "300px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={className}>
      {show ? children : <div className="h-full rounded-[20px] bg-deep" />}
    </div>
  );
}

const NeuralField = lazy("NeuralField");
const PromptToUI = lazy("PromptToUI");
const MagneticType = lazy("MagneticType");
const TokenStream = lazy("TokenStream");
const SpringLab = lazy("SpringLab");

function LabCard({ title, tags, children, className = "" }: { title: string; tags: string; children: React.ReactNode; className?: string }) {
  return (
    <article className={`card flex flex-col p-3 ${className}`}>
      <div className="flex-1">{children}</div>
      <div className="flex items-end justify-between px-4 pb-3 pt-5">
        <div>
          <h3 className="text-[19px] font-bold">{title}</h3>
          <p className="label mt-1">{tags}</p>
        </div>
      </div>
    </article>
  );
}

export function Lab() {
  return (
    <MochiSection id="lab" anchor="lab" className="relative container-page py-16 md:py-24" aria-labelledby="lab-title">
      <div aria-hidden className="pointer-events-none absolute -right-32 top-0 h-[700px] w-[700px] bg-[radial-gradient(closest-side,rgb(var(--magenta)/0.15),transparent)]" />
      <SectionHeader n="05" label="Lab" right="5 experiments" />
      <h2 id="lab-title" className="relative mt-12">
        <MaskLines>
          {[
            <span key="a" className="caps block text-[clamp(28px,6.7vw,96px)]">Playground</span>,
            <span key="b" className="serif-it block pl-[28%] text-[clamp(34px,5.4vw,78px)] leading-none text-magenta">unfinished, on purpose.</span>,
          ]}
        </MaskLines>
      </h2>

      <div className="relative mt-16 grid gap-5 lg:grid-cols-12">
        <Reveal className="lg:col-span-7">
          <LabCard title="Neural Field" tags="Canvas · mouse-reactive · offscreen pausing" className="h-full">
            <WhenVisible className="h-[380px]"><NeuralField /></WhenVisible>
          </LabCard>
        </Reveal>
        <Reveal delay={0.08} className="lg:col-span-5">
          <LabCard title="Prompt → UI" tags="AI · structured output · shadcn" className="h-full">
            <WhenVisible className="h-[380px]"><PromptToUI /></WhenVisible>
          </LabCard>
        </Reveal>
        <Reveal className="lg:col-span-4">
          <LabCard title="Magnetic Type" tags="Motion · springs" className="h-full">
            <WhenVisible className="h-[280px]"><MagneticType /></WhenVisible>
          </LabCard>
        </Reveal>
        <Reveal delay={0.06} className="lg:col-span-4">
          <LabCard title="Token Stream" tags="AI · logprobs · visualisation" className="h-full">
            <WhenVisible className="h-[280px]"><TokenStream /></WhenVisible>
          </LabCard>
        </Reveal>
        <Reveal delay={0.12} className="lg:col-span-4">
          <LabCard title="Spring Lab" tags="Motion · physics · framer" className="h-full">
            <WhenVisible className="h-[280px]"><SpringLab /></WhenVisible>
          </LabCard>
        </Reveal>
      </div>
      <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
        <TextLink href="https://github.com/urjamodi24/portfolio-26/tree/main/components/lab" color="magenta">Source for these experiments → GitHub</TextLink>
        <p className="label">Previews pause offscreen · static under reduced motion</p>
      </div>
    </MochiSection>
  );
}
