"use client";

import { motion } from "framer-motion";
import { fadeUp } from "./motion";

type Props = {
  id: string;
  eyebrow: string;
  title: React.ReactNode;
  children: React.ReactNode;
};

export default function Section({ id, eyebrow, title, children }: Props) {
  return (
    <section id={id} className="relative scroll-mt-24 px-5 py-20 sm:py-28">
      <div className="mx-auto w-full max-w-5xl">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="mb-12"
        >
          <p className="mb-3 flex items-center gap-3 font-display text-sm uppercase tracking-[0.3em] text-violet">
            <span className="h-px w-8 bg-gradient-to-r from-violet to-transparent" />
            {eyebrow}
          </p>
          <h2 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-5xl">
            {title}
          </h2>
        </motion.div>
        {children}
      </div>
    </section>
  );
}
