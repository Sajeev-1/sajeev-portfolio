"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, CalendarDays, CircleCheck, ExternalLink, Layers, X } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { projects, type Project } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { TechIcon } from "@/components/ui/tech-icon";
import { buttonClass } from "@/components/ui/button-styles";
import { ProjectPreview } from "./project-preview";
import { cn } from "@/lib/utils";

const MAX_TOOLS = 6;

function ProjectLinks({ project }: { project: Project }) {
  return (
    <>
      {project.github && (
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className={buttonClass("secondary", "px-4 py-2.5")}
        >
          <FaGithub className="size-4" /> Source
        </a>
      )}
      {project.live && (
        <a
          href={project.live}
          target="_blank"
          rel="noopener noreferrer"
          className={buttonClass("secondary", "px-4 py-2.5")}
        >
          <ExternalLink className="size-4" /> Live demo
        </a>
      )}
    </>
  );
}

function ProjectCard({
  project,
  index,
  onOpen,
}: {
  project: Project;
  index: number;
  onOpen: (p: Project, trigger: HTMLElement) => void;
}) {
  const reversed = index % 2 === 1;
  const extra = project.tools.length - MAX_TOOLS;

  return (
    <Reveal from={reversed ? "right" : "left"} distance={48}>
      <SpotlightCard tilt maxTilt={2.5} className="p-3 sm:p-4">
        <article className="grid items-center gap-6 lg:grid-cols-2 lg:gap-10">
          <button
            type="button"
            onClick={(e) => onOpen(project, e.currentTarget)}
            aria-label={`Open details for ${project.title}`}
            className={cn(
              "group/preview relative block aspect-[16/11] w-full overflow-hidden rounded-2xl",
              reversed && "lg:order-2",
            )}
          >
            <div className="size-full transition-transform duration-700 ease-out group-hover/preview:scale-[1.04]">
              <ProjectPreview project={project} />
            </div>
            <span className="absolute right-4 top-4 grid size-10 translate-y-2 place-items-center rounded-full bg-white text-black opacity-0 shadow-lg transition-all duration-300 group-hover/preview:translate-y-0 group-hover/preview:opacity-100">
              <ArrowUpRight className="size-5" />
            </span>
          </button>

          <div className="px-2 pb-4 sm:px-3 lg:py-6 lg:pr-6">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-muted">
              <span className="text-gradient font-semibold">0{index + 1}</span>
              <span aria-hidden>/</span>
              <span>{project.category}</span>
              <span className="inline-flex items-center gap-3">
                <span aria-hidden>·</span>
                <span className="inline-flex items-center gap-1">
                  <CalendarDays className="size-3.5" />
                  {project.date}
                </span>
              </span>
            </div>

            <h3 className="mt-4 text-2xl font-bold text-fg sm:text-3xl">{project.title}</h3>
            <p className="mt-1 font-medium text-accent-2">{project.subtitle}</p>
            <p className="mt-4 leading-relaxed text-muted">{project.summary}</p>

            <ul className="mt-5 grid gap-2 sm:grid-cols-2">
              {project.features.map((f) => (
                <li key={f} className="flex items-center gap-2 text-sm text-fg">
                  <CircleCheck className="size-4 shrink-0 text-accent-3" />
                  {f}
                </li>
              ))}
            </ul>

            <ul className="mt-6 flex flex-wrap gap-2" aria-label="Tech stack">
              {project.tools.slice(0, MAX_TOOLS).map((t) => (
                <li
                  key={t}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-card px-2.5 py-1.5 text-xs font-medium text-fg"
                >
                  <TechIcon name={t} className="size-3.5" />
                  {t}
                </li>
              ))}
              {extra > 0 && (
                <li className="rounded-lg border border-dashed border-line-strong px-2.5 py-1.5 text-xs font-medium text-muted">
                  +{extra} more
                </li>
              )}
            </ul>

            <div className="mt-7 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={(e) => onOpen(project, e.currentTarget)}
                className={buttonClass("primary", "px-5 py-2.5")}
              >
                <Layers className="size-4" />
                View details
              </button>
              <ProjectLinks project={project} />
            </div>
          </div>
        </article>
      </SpotlightCard>
    </Reveal>
  );
}

function ProjectModal({ project, onClose }: { project: Project | null; onClose: () => void }) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) return;
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key !== "Tab" || !dialogRef.current) return;
      const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last?.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-[80] flex items-end justify-center p-0 sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            aria-hidden
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-md"
          />
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={{ opacity: 0, y: 60, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.97 }}
            transition={{ type: "spring", stiffness: 260, damping: 28 }}
            className="relative max-h-[92dvh] w-full max-w-3xl overflow-y-auto rounded-t-3xl border border-line bg-elevated shadow-2xl sm:rounded-3xl"
          >
            <div className="relative h-52 sm:h-64">
              <ProjectPreview project={project} />
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="absolute right-4 top-4 z-10 grid size-10 place-items-center rounded-full bg-black/50 text-white backdrop-blur transition-colors hover:bg-black/70"
              >
                <X className="size-5" />
              </button>
            </div>

            <div className="p-6 sm:p-9">
              <p className="flex flex-wrap items-center gap-2 font-mono text-xs text-muted">
                {project.category} <span aria-hidden>·</span> {project.date}
              </p>
              <h3 id="project-modal-title" className="mt-3 text-3xl font-bold text-fg">
                {project.title}
              </h3>
              <p className="mt-1 font-medium text-accent-2">{project.subtitle}</p>
              <p className="mt-4 leading-relaxed text-muted">{project.summary}</p>

              <h4 className="mt-8 font-mono text-xs uppercase tracking-[0.2em] text-muted">
                Key contributions
              </h4>
              <motion.ol
                initial="hidden"
                animate="show"
                variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08, delayChildren: 0.15 } } }}
                className="mt-4 space-y-3"
              >
                {project.highlights.map((h, i) => (
                  <motion.li
                    key={i}
                    variants={{ hidden: { opacity: 0, x: -12 }, show: { opacity: 1, x: 0 } }}
                    className="flex gap-4 rounded-2xl border border-line bg-card p-4"
                  >
                    <span className="text-gradient font-display text-lg font-bold">0{i + 1}</span>
                    <p className="text-sm leading-relaxed text-fg/90">{h}</p>
                  </motion.li>
                ))}
              </motion.ol>

              <h4 className="mt-8 font-mono text-xs uppercase tracking-[0.2em] text-muted">
                Tech stack
              </h4>
              <ul className="mt-4 flex flex-wrap gap-2">
                {project.tools.map((t) => (
                  <li
                    key={t}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-card px-3 py-1.5 text-sm text-fg"
                  >
                    <TechIcon name={t} />
                    {t}
                  </li>
                ))}
              </ul>

              {(project.github || project.live) && (
                <div className="mt-8 flex flex-wrap gap-3">
                  <ProjectLinks project={project} />
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function Projects() {
  const [active, setActive] = useState<Project | null>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  const open = (p: Project, trigger: HTMLElement) => {
    triggerRef.current = trigger;
    setActive(p);
  };

  const close = useCallback(() => {
    setActive(null);
    // Return focus to whatever opened the dialog.
    requestAnimationFrame(() => triggerRef.current?.focus());
  }, []);

  return (
    <section id="projects" aria-labelledby="projects-title" className="relative py-28 md:py-36">
      <div
        aria-hidden
        className="pointer-events-none absolute right-0 top-1/4 -z-10 size-[36rem] rounded-full bg-cyan-500/10 blur-[140px]"
      />
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          id="projects-title"
          index="03"
          eyebrow="Featured projects"
          title="Things I've"
          highlight="built."
          description="Real-world applications covering secure authentication, financial accounting, real-time task management and geospatial property search."
        />

        <div className="flex flex-col gap-8 md:gap-10">
          {projects.map((project, i) => (
            <ProjectCard key={project.slug} project={project} index={i} onOpen={open} />
          ))}
        </div>
      </div>

      <ProjectModal project={active} onClose={close} />
    </section>
  );
}
