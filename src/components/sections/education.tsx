"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { BookOpenText, GraduationCap, MapPin, School, type LucideIcon } from "lucide-react";
import { education, type EducationItem } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/section-heading";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { cn } from "@/lib/utils";

const icons: Record<EducationItem["icon"], LucideIcon> = {
  university: GraduationCap,
  diploma: BookOpenText,
  school: School,
};

export function Education() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });

  return (
    <section id="education" aria-labelledby="education-title" className="relative py-28 md:py-36">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          id="education-title"
          index="04"
          eyebrow="Education"
          title="Learning"
          highlight="journey."
          align="center"
        />

        <div ref={ref} className="relative mx-auto max-w-5xl">
          <div aria-hidden className="absolute left-5 top-0 h-full w-px bg-line md:left-1/2" />
          <motion.div
            aria-hidden
            style={{ scaleY }}
            className="absolute left-5 top-0 h-full w-[2px] origin-top -translate-x-[0.5px] bg-gradient-to-b from-accent-1 via-accent-2 to-accent-3 md:left-1/2"
          />

          <ol className="space-y-10 md:space-y-16">
            {education.map((item, i) => {
              const Icon = icons[item.icon];
              const left = i % 2 === 0;
              return (
                <li key={item.institution} className="relative md:grid md:grid-cols-2 md:gap-20">
                  <motion.span
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true, amount: 1 }}
                    transition={{ type: "spring", stiffness: 300, damping: 18, delay: 0.1 }}
                    className="absolute left-5 top-6 z-10 grid size-11 -translate-x-1/2 place-items-center rounded-full border border-line-strong bg-elevated text-fg shadow-soft md:left-1/2"
                  >
                    {item.current && (
                      <span aria-hidden className="absolute inset-0 animate-ping rounded-full bg-accent-1/30" />
                    )}
                    <Icon className="relative size-5 text-accent-1" />
                  </motion.span>

                  <motion.div
                    initial={{ opacity: 0, x: left ? -60 : 60, filter: "blur(6px)" }}
                    whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                    className={cn("pl-16 md:pl-0", left ? "md:col-start-1" : "md:col-start-2")}
                  >
                    <SpotlightCard className="p-6 sm:p-7">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-full border border-line bg-card px-3 py-1 font-mono text-xs text-fg">
                          {item.period}
                        </span>
                        {item.current && (
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-300">
                            <span className="size-1.5 animate-pulse rounded-full bg-emerald-500" />
                            In progress
                          </span>
                        )}
                      </div>
                      <h3 className="mt-4 text-xl font-semibold leading-snug text-fg">
                        {item.qualification}
                      </h3>
                      {item.detail && <p className="mt-1 text-sm text-accent-2">{item.detail}</p>}
                      <p className="mt-3 font-medium text-fg/85">{item.institution}</p>
                      <p className="mt-2 inline-flex items-center gap-1.5 text-sm text-muted">
                        <MapPin className="size-3.5" /> {item.location}
                      </p>
                    </SpotlightCard>
                  </motion.div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
