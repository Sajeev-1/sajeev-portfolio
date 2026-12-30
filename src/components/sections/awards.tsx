"use client";

import { motion } from "motion/react";
import { Sparkle, Trophy } from "lucide-react";
import { awards } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";

// Fixed positions (no Math.random) so server and client render the same markup.
const SPARKS = Array.from({ length: 10 }, (_, i) => {
  const angle = (i / 10) * Math.PI * 2;
  const dist = 78 + (i % 3) * 14;
  return {
    x: Math.round(Math.cos(angle) * dist),
    y: Math.round(Math.sin(angle) * dist),
    size: 10 + (i % 3) * 4,
  };
});

function Medal() {
  return (
    <motion.div initial="rest" animate="rest" whileHover="burst" className="relative grid size-36 shrink-0 place-items-center">
      {SPARKS.map((s, i) => (
        <motion.span
          key={i}
          aria-hidden
          className="absolute text-amber-400"
          variants={{
            rest: { x: 0, y: 0, scale: 0, opacity: 0 },
            burst: {
              x: s.x,
              y: s.y,
              scale: [0, 1.2, 0.8],
              opacity: [0, 1, 0],
              transition: { duration: 0.9, delay: i * 0.02, ease: "easeOut" },
            },
          }}
        >
          <Sparkle className="fill-current" style={{ width: s.size, height: s.size }} />
        </motion.span>
      ))}
      <div aria-hidden className="absolute inset-0 animate-spin rounded-full border-2 border-dashed border-amber-400/40 [animation-duration:20s]" />
      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
        className="relative grid size-24 place-items-center rounded-full bg-gradient-to-br from-amber-300 via-amber-500 to-orange-600 shadow-[0_10px_40px_-5px_rgba(245,158,11,0.6)]"
      >
        <div className="absolute inset-1.5 rounded-full border border-white/40" />
        <Trophy className="size-11 text-white drop-shadow" strokeWidth={1.75} />
      </motion.div>
    </motion.div>
  );
}

export function Awards() {
  return (
    <section id="awards" aria-labelledby="awards-title" className="relative py-28 md:py-36">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 size-[32rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-500/10 blur-[140px]"
      />
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          id="awards-title"
          index="05"
          eyebrow="Honors & awards"
          title="Recognition"
          highlight="earned."
          align="center"
        />

        {awards.map((award) => (
          <Reveal key={award.title} className="mx-auto max-w-3xl">
            <div className="relative rounded-[28px] p-[1.5px]">
              <div aria-hidden className="border-spin absolute inset-0 rounded-[28px]" />
              <div className="relative overflow-hidden rounded-[27px] bg-elevated p-8 sm:p-12">
                <div
                  aria-hidden
                  className="animate-shimmer pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/10 to-transparent"
                />
                <div className="bg-dots absolute inset-0 opacity-40" aria-hidden />
                <div className="relative flex flex-col items-center gap-8 text-center sm:flex-row sm:text-left">
                  <Medal />
                  <div>
                    <span className="inline-block rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 font-mono text-xs text-amber-700 dark:text-amber-300">
                      {award.year}
                    </span>
                    <h3 className="mt-4 text-2xl font-bold text-fg sm:text-3xl">{award.title}</h3>
                    <p className="mt-2 bg-gradient-to-r from-amber-500 to-orange-500 bg-clip-text text-lg font-semibold text-transparent dark:from-amber-300 dark:to-orange-400">
                      {award.result}
                    </p>
                    <p className="mt-3 text-muted">
                      Organized by <span className="font-medium text-fg">{award.organization}</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
