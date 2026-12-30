"use client";

import { motion } from "motion/react";
import { Briefcase, GraduationCap, MapPin, Quote } from "lucide-react";
import { profile, stats } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal, staggerChild, staggerParent } from "@/components/ui/reveal";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { AnimatedCounter } from "@/components/ui/animated-counter";

export function About() {
  const facts = [
    { icon: Briefcase, label: profile.role },
    { icon: GraduationCap, label: "BSc (Hons) IT · SLIIT, Colombo" },
    { icon: MapPin, label: `Based in ${profile.location}` },
  ];

  return (
    <section id="about" aria-labelledby="about-title" className="relative py-28 md:py-36">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          id="about-title"
          index="01"
          eyebrow="About me"
          title="Curious mind,"
          highlight="builder at heart."
        />

        <div className="grid gap-5 lg:grid-cols-5">
          <Reveal className="lg:col-span-3">
            <SpotlightCard className="h-full p-7 sm:p-10">
              <Quote aria-hidden className="mb-6 size-9 text-accent-1 opacity-80" />
              <p className="text-lg leading-relaxed text-fg/90 sm:text-xl sm:leading-relaxed">
                {profile.objective}
              </p>

              <motion.ul
                variants={staggerParent(0.06)}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.5 }}
                className="mt-8 flex flex-wrap gap-2"
              >
                {profile.traits.map((trait) => (
                  <motion.li
                    key={trait}
                    variants={staggerChild}
                    className="rounded-full border border-line bg-card px-3.5 py-1.5 text-sm text-fg"
                  >
                    {trait}
                  </motion.li>
                ))}
              </motion.ul>

              <div className="mt-8 grid gap-3 border-t border-line pt-8 sm:grid-cols-3">
                {facts.map(({ icon: Icon, label }) => (
                  <div key={label} className="flex items-start gap-3 text-sm text-muted">
                    <span className="grid size-8 shrink-0 place-items-center rounded-lg border border-line bg-card text-accent-2">
                      <Icon className="size-4" />
                    </span>
                    <span className="pt-1.5 leading-snug">{label}</span>
                  </div>
                ))}
              </div>
            </SpotlightCard>
          </Reveal>

          <div className="grid grid-cols-2 gap-5 lg:col-span-2">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={0.1 + i * 0.08}>
                <SpotlightCard className="flex h-full flex-col justify-between p-6 sm:p-7">
                  <span className="font-mono text-xs text-muted">0{i + 1}</span>
                  <div className="mt-6">
                    <p className="text-gradient font-display text-5xl font-bold tracking-tight sm:text-6xl">
                      {s.prefix}
                      <AnimatedCounter value={s.value} />
                      {s.suffix}
                    </p>
                    <p className="mt-2 text-sm leading-snug text-muted">{s.label}</p>
                  </div>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
