"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowDown, ArrowRight, FileDown, GraduationCap, Mail, Trophy } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { profile } from "@/data/portfolio";
import { Magnetic } from "@/components/ui/magnetic";
import { TechIcon } from "@/components/ui/tech-icon";
import { buttonClass } from "@/components/ui/button-styles";

const ease = [0.22, 1, 0.36, 1] as const;

/** Colour for letter i of n, sweeping accent-1 -> accent-2 -> accent-3. */
function gradientStop(i: number, n: number) {
  const t = n <= 1 ? 0 : i / (n - 1);
  const [a, b, p] =
    t < 0.5 ? ["--accent-1", "--accent-2", t * 2] : ["--accent-2", "--accent-3", (t - 0.5) * 2];
  const pct = Math.round((p as number) * 100);
  return `color-mix(in oklab, var(${a}) ${100 - pct}%, var(${b}) ${pct}%)`;
}

function AnimatedName() {
  const words = [profile.firstName, profile.lastName];
  return (
    <h1
      aria-label={profile.name}
      className="font-display text-[clamp(2.75rem,8.5vw,6rem)] font-bold leading-[0.95] tracking-[-0.04em] text-fg"
    >
      {words.map((word, w) => (
        <span key={word} aria-hidden className="block overflow-hidden pb-[0.08em]">
          {word.split("").map((ch, i) => {
            const order = w === 0 ? i : words[0].length + i;
            const delay = 0.35 + order * 0.035;
            return (
              <motion.span
                key={`${ch}-${i}`}
                className="inline-block"
                style={w === 1 ? { color: gradientStop(i, word.length) } : undefined}
                initial={{ y: "110%", opacity: 0, rotate: 8 }}
                animate={{ y: "0%", opacity: 1, rotate: 0 }}
                transition={{ duration: 0.8, delay, ease }}
              >
                {ch}
              </motion.span>
            );
          })}
        </span>
      ))}
    </h1>
  );
}

function Typewriter({ words }: { words: readonly string[] }) {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [text, setText] = useState<string>(words[0]);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[index];
    let t: ReturnType<typeof setTimeout>;
    if (reduce) {
      t = setTimeout(() => {
        const next = (index + 1) % words.length;
        setIndex(next);
        setText(words[next]);
      }, 3200);
    } else if (!deleting && text === word) {
      t = setTimeout(() => setDeleting(true), 2200);
    } else if (deleting && text === "") {
      t = setTimeout(() => {
        setDeleting(false);
        setIndex((index + 1) % words.length);
      }, 250);
    } else {
      t = setTimeout(
        () => setText(deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1)),
        deleting ? 30 : 65,
      );
    }
    return () => clearTimeout(t);
  }, [text, deleting, index, words, reduce]);

  return (
    <span className="font-mono text-base text-fg sm:text-lg">
      <span className="text-accent-2">&gt;</span> {text}
      <span className="ml-0.5 inline-block h-[1.1em] w-[2px] translate-y-[3px] animate-pulse bg-accent-1" />
    </span>
  );
}

function HeroBackground() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y1 = useTransform(scrollYProgress, [0, 1], ["0%", "35%"]);
  const y2 = useTransform(scrollYProgress, [0, 1], ["0%", "-25%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <motion.div ref={ref} aria-hidden style={{ opacity }} className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="bg-dots mask-radial absolute inset-0" />
      <motion.div style={{ y: y1 }} className="absolute -left-[10%] -top-[10%] size-[45rem] max-w-[120vw]">
        <div className="animate-aurora size-full rounded-full bg-violet-500/25 blur-[120px] dark:bg-violet-600/30" />
      </motion.div>
      <motion.div style={{ y: y2 }} className="absolute -right-[15%] top-[10%] size-[40rem] max-w-[110vw]">
        <div className="animate-aurora size-full rounded-full bg-cyan-400/25 blur-[120px] [animation-delay:-6s] dark:bg-cyan-500/20" />
      </motion.div>
      <div className="absolute bottom-[-20%] left-[30%] size-[36rem] max-w-[100vw]">
        <div className="animate-aurora size-full rounded-full bg-emerald-400/20 blur-[120px] [animation-delay:-12s] dark:bg-emerald-500/15" />
      </div>
      <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-b from-transparent to-bg" />
    </motion.div>
  );
}

const orbitBadges = [
  { name: "React", className: "left-[2%] top-[18%]", d: 4.2 },
  { name: "Next.js", className: "right-[4%] top-[8%]", d: 5 },
  { name: "NestJS", className: "right-[-2%] top-[52%]", d: 4.6 },
  { name: "TypeScript", className: "left-[-2%] bottom-[22%]", d: 5.4 },
  { name: "MongoDB", className: "right-[16%] bottom-[2%]", d: 4.8 },
];

function ProfileOrb({ photo }: { photo: string | null }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1.1, delay: 0.3, ease }}
      className="relative mx-auto aspect-square w-full max-w-[300px] sm:max-w-[380px] lg:max-w-[440px]"
    >
      {/* Orbit rings */}
      <div aria-hidden className="absolute inset-0 animate-spin rounded-full border border-dashed border-line-strong [animation-duration:60s]" />
      <div aria-hidden className="absolute inset-[9%] animate-spin rounded-full border border-line [animation-direction:reverse] [animation-duration:45s]">
        <span className="bg-accent-gradient absolute left-1/2 top-0 size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full shadow-[0_0_20px_var(--accent-2)]" />
      </div>

      {/* Core */}
      <div className="absolute inset-[18%] rounded-full">
        <div aria-hidden className="border-spin absolute -inset-1 rounded-full opacity-70 blur-xl" />
        <div aria-hidden className="border-spin absolute inset-0 rounded-full" />
        <div className="absolute inset-[3px] overflow-hidden rounded-full bg-elevated">
          {photo ? (
            <Image
              src={photo}
              alt={`Portrait of ${profile.name}`}
              fill
              preload
              sizes="(min-width: 1024px) 300px, 60vw"
              className="object-cover transition-transform duration-700 ease-out hover:scale-105"
            />
          ) : (
            <div className="relative grid size-full place-items-center">
              <div aria-hidden className="bg-dots absolute inset-0 opacity-60" />
              <div aria-hidden className="absolute inset-0 bg-gradient-to-br from-violet-500/15 via-transparent to-cyan-500/15" />
              <span
                role="img"
                aria-label={`${profile.name} monogram`}
                className="text-gradient animate-gradient relative font-display text-[clamp(4rem,12vw,7.5rem)] font-bold tracking-tighter"
              >
                {profile.initials}
              </span>
              <span aria-hidden className="absolute bottom-[18%] font-mono text-[10px] uppercase tracking-[0.35em] text-muted">
                &lt;/dev&gt;
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Floating tech badges */}
      {orbitBadges.map((b, i) => (
        <motion.div
          key={b.name}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.9 + i * 0.12, type: "spring", stiffness: 260, damping: 18 }}
          className={`absolute ${b.className}`}
        >
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: b.d, repeat: Infinity, ease: "easeInOut" }}
            className="glass flex items-center gap-2 rounded-full px-3 py-2 text-xs font-medium text-fg shadow-soft"
          >
            <TechIcon name={b.name} className="size-4" />
            <span className="hidden sm:inline">{b.name}</span>
          </motion.div>
        </motion.div>
      ))}
    </motion.div>
  );
}

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 24, filter: "blur(6px)" },
  animate: { opacity: 1, y: 0, filter: "blur(0px)" },
  transition: { duration: 0.8, delay, ease },
});

export function Hero({ photo }: { photo: string | null }) {
  const socials = [
    { href: profile.github, label: "GitHub", icon: FaGithub },
    { href: profile.linkedin, label: "LinkedIn", icon: FaLinkedinIn },
    { href: `mailto:${profile.email}`, label: "Email", icon: Mail },
  ];

  return (
    <section
      id="top"
      aria-label="Introduction"
      className="relative isolate flex min-h-dvh items-center overflow-hidden pb-24 pt-32 lg:pt-28"
    >
      <HeroBackground />

      <div className="mx-auto grid w-full max-w-6xl items-center gap-16 px-6 lg:grid-cols-[1.2fr_0.8fr] lg:gap-10">
        <div>
          <motion.div {...fadeUp(0.1)}>
            <span className="glass inline-flex items-center gap-2.5 rounded-full px-4 py-1.5 text-xs font-medium text-fg">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
              </span>
              Open to opportunities · {profile.location}
            </span>
          </motion.div>

          <motion.p {...fadeUp(0.2)} className="mb-3 mt-7 font-mono text-sm text-muted">
            Hi there, I&apos;m
          </motion.p>

          <AnimatedName />

          <motion.div {...fadeUp(1.0)} className="mt-6 h-8">
            <span className="sr-only">{profile.roles.join(", ")}</span>
            <span aria-hidden>
              <Typewriter words={profile.roles} />
            </span>
          </motion.div>

          <motion.p {...fadeUp(1.1)} className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            {profile.intro}
          </motion.p>

          <motion.div {...fadeUp(1.2)} className="mt-9 flex flex-wrap items-center gap-3">
            <Magnetic>
              <a href="#projects" className={buttonClass("primary")}>
                View my work
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </a>
            </Magnetic>
            <Magnetic>
              <a href={profile.cv} download className={buttonClass("secondary")}>
                <FileDown className="size-4 transition-transform group-hover:-translate-y-0.5" />
                Download CV
              </a>
            </Magnetic>
            <a href="#contact" className={buttonClass("ghost", "px-3")}>
              Let&apos;s talk
            </a>
          </motion.div>

          <motion.div {...fadeUp(1.3)} className="mt-10 flex flex-wrap items-center gap-5">
            <div className="flex gap-2">
              {socials.map(({ href, label, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                  aria-label={label}
                  className="grid size-11 place-items-center rounded-full border border-line bg-card text-muted transition-all duration-300 hover:-translate-y-1 hover:border-line-strong hover:text-fg"
                >
                  <Icon className="size-[18px]" />
                </a>
              ))}
            </div>
            <span className="hidden h-8 w-px bg-line-strong sm:block" aria-hidden />
            <div className="flex flex-col gap-1.5 text-xs text-muted">
              <span className="inline-flex items-center gap-2">
                <GraduationCap className="size-3.5 text-accent-1" /> BSc (Hons) IT · SLIIT
              </span>
              <span className="inline-flex items-center gap-2">
                <Trophy className="size-3.5 text-amber-500" /> 1st Place · Yarl Geek Challenge Jr.
              </span>
            </div>
          </motion.div>
        </div>

        <ProfileOrb photo={photo} />
      </div>

      <motion.a
        href="#about"
        aria-label="Scroll to About section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-muted transition-colors hover:text-fg md:flex"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <span className="relative flex h-10 w-6 justify-center rounded-full border border-line-strong">
          <motion.span
            animate={{ y: [6, 18, 6], opacity: [1, 0.2, 1] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="mt-0 block h-2 w-1 rounded-full bg-fg"
          />
        </span>
        <ArrowDown className="size-3 animate-bounce" />
      </motion.a>
    </section>
  );
}
