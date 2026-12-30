"use client";

import { motion } from "motion/react";
import {
  Braces,
  BrainCircuit,
  Database,
  LayoutTemplate,
  Server,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { skillCategories, type SkillCategory } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal, staggerChild, staggerParent } from "@/components/ui/reveal";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { TechIcon } from "@/components/ui/tech-icon";
import { cn } from "@/lib/utils";

const categoryIcon: Record<SkillCategory["id"], LucideIcon> = {
  languages: Braces,
  frontend: LayoutTemplate,
  backend: Server,
  databases: Database,
  tools: Sparkles,
  concepts: BrainCircuit,
};

const layout: Record<SkillCategory["id"], string> = {
  languages: "",
  frontend: "",
  backend: "",
  databases: "",
  tools: "md:col-span-2",
  concepts: "md:col-span-2 lg:col-span-3",
};

function SkillCard({ category, index }: { category: SkillCategory; index: number }) {
  const Icon = categoryIcon[category.id];
  const isConcepts = category.id === "concepts";

  return (
    <Reveal delay={(index % 3) * 0.08} className={cn("h-full", layout[category.id])}>
      <SpotlightCard className="h-full p-6 sm:p-7">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="relative grid size-11 place-items-center rounded-xl border border-line bg-card text-fg">
              <span
                aria-hidden
                className="bg-accent-gradient absolute inset-0 rounded-xl opacity-15 transition-opacity duration-500 group-hover/spot:opacity-30"
              />
              <Icon className="relative size-5" />
            </span>
            <div>
              <h3 className="text-lg font-semibold text-fg">{category.title}</h3>
              <p className="text-sm text-muted">{category.blurb}</p>
            </div>
          </div>
          <span className="font-mono text-xs text-muted">
            {String(category.items.length).padStart(2, "0")}
          </span>
        </div>

        <motion.ul
          variants={staggerParent(0.045, 0.15)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          className="mt-6 flex flex-wrap gap-2"
        >
          {category.items.map((item) => (
            <motion.li
              key={item}
              variants={staggerChild}
              whileHover={{ y: -3, scale: 1.04 }}
              className={cn(
                "inline-flex items-center gap-2 rounded-xl border border-line bg-card px-3 py-2 text-sm text-fg transition-colors hover:border-line-strong hover:bg-card-hover",
                isConcepts && "px-4",
              )}
            >
              {isConcepts ? (
                <span aria-hidden className="bg-accent-gradient size-1.5 rounded-full" />
              ) : (
                <TechIcon name={item} />
              )}
              {item}
            </motion.li>
          ))}
        </motion.ul>
      </SpotlightCard>
    </Reveal>
  );
}

function MarqueeRow({ items, reverse = false }: { items: string[]; reverse?: boolean }) {
  return (
    <div className="group mask-fade-x flex overflow-hidden [--duration:45s]">
      {[0, 1].map((copy) => (
        <ul
          key={copy}
          aria-hidden={copy === 1 || undefined}
          className={cn(
            "flex shrink-0 items-center gap-4 pr-4 group-hover:[animation-play-state:paused]",
            reverse ? "animate-marquee-reverse" : "animate-marquee",
          )}
        >
          {items.map((item) => (
            <li
              key={`${copy}-${item}`}
              className="flex items-center gap-2.5 whitespace-nowrap rounded-2xl border border-line bg-card px-5 py-3 text-sm font-medium text-fg"
            >
              <TechIcon name={item} className="size-5" />
              {item}
            </li>
          ))}
        </ul>
      ))}
    </div>
  );
}

export function Skills() {
  const tech = skillCategories.filter((c) => c.id !== "concepts").flatMap((c) => c.items);
  const half = Math.ceil(tech.length / 2);

  return (
    <section id="skills" aria-labelledby="skills-title" className="relative py-28 md:py-36">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/3 -z-10 size-[40rem] -translate-x-1/2 rounded-full bg-violet-500/10 blur-[140px]"
      />
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          id="skills-title"
          index="02"
          eyebrow="Skills & tools"
          title="My tech"
          highlight="toolbox."
          description="Languages, frameworks and tools I use to take products from idea to production, plus the engineering fundamentals behind them."
        />

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, i) => (
            <SkillCard key={category.id} category={category} index={i} />
          ))}
        </div>
      </div>

      <Reveal className="mt-20 flex flex-col gap-4">
        <MarqueeRow items={tech.slice(0, half)} />
        <MarqueeRow items={tech.slice(half)} reverse />
      </Reveal>
    </section>
  );
}
