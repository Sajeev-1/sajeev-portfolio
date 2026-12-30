"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { FileDown, Menu, X } from "lucide-react";
import { navLinks, profile } from "@/data/portfolio";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { cn } from "@/lib/utils";

function useActiveSection(ids: readonly string[]) {
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    const hero = document.getElementById("top");
    if (hero) observer.observe(hero);
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [ids]);
  return active === "top" ? null : active;
}

export function Navbar() {
  const ids = navLinks.map((l) => l.id);
  const active = useActiveSection(ids);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 24);
    setHidden(y > prev && y > 320 && !open);
  });

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: hidden ? -110 : 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-3 z-50 px-3 sm:top-4"
    >
      <nav
        aria-label="Primary"
        className={cn(
          "mx-auto flex max-w-5xl items-center justify-between gap-2 rounded-full border px-2 py-2 transition-all duration-500 sm:px-3",
          scrolled || open
            ? "border-line bg-elevated/80 shadow-soft backdrop-blur-xl backdrop-saturate-150"
            : "border-transparent bg-transparent",
        )}
      >
        <a
          href="#top"
          className="group flex items-center gap-2.5 rounded-full py-1 pl-1 pr-3"
          aria-label={`${profile.name}, home`}
          onClick={() => setOpen(false)}
        >
          <span className="relative grid size-9 place-items-center rounded-full">
            <span className="border-spin absolute inset-0 rounded-full" aria-hidden />
            <span className="absolute inset-[2px] rounded-full bg-bg" aria-hidden />
            <span className="text-gradient relative font-display text-sm font-bold">
              {profile.initials}
            </span>
          </span>
          <span className="hidden font-display text-sm font-semibold tracking-tight text-fg sm:block">
            {profile.firstName.slice(0, 1)}. {profile.lastName}
          </span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                aria-current={active === link.id ? "true" : undefined}
                className={cn(
                  "relative block rounded-full px-3.5 py-2 text-sm font-medium transition-colors",
                  active === link.id ? "text-fg" : "text-muted hover:text-fg",
                )}
              >
                {active === link.id && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 -z-10 rounded-full border border-line-strong bg-card-hover"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <a
            href={profile.cv}
            download
            className="hidden items-center gap-2 rounded-full bg-fg px-4 py-2.5 text-sm font-semibold text-bg transition-transform hover:scale-[1.03] active:scale-95 sm:inline-flex"
          >
            <FileDown className="size-4" /> Resume
          </a>
          <button
            type="button"
            className="grid size-10 place-items-center rounded-full border border-line bg-card text-fg md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={open ? "x" : "menu"}
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                {open ? <X className="size-5" /> : <Menu className="size-5" />}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.97 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mt-2 max-w-5xl origin-top overflow-hidden rounded-3xl border border-line bg-elevated/95 p-3 shadow-soft backdrop-blur-xl md:hidden"
          >
            <motion.ul
              initial="hidden"
              animate="show"
              variants={{ hidden: {}, show: { transition: { staggerChildren: 0.05, delayChildren: 0.05 } } }}
              className="flex flex-col"
            >
              {navLinks.map((link, i) => (
                <motion.li
                  key={link.id}
                  variants={{ hidden: { opacity: 0, x: -16 }, show: { opacity: 1, x: 0 } }}
                >
                  <a
                    href={`#${link.id}`}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "flex items-center justify-between rounded-2xl px-4 py-3.5 text-base font-medium transition-colors hover:bg-card-hover",
                      active === link.id ? "bg-card-hover text-fg" : "text-muted",
                    )}
                  >
                    {link.label}
                    <span className="font-mono text-xs text-muted">0{i + 1}</span>
                  </a>
                </motion.li>
              ))}
              <motion.li
                variants={{ hidden: { opacity: 0, x: -16 }, show: { opacity: 1, x: 0 } }}
                className="mt-2"
              >
                <a
                  href={profile.cv}
                  download
                  className="flex items-center justify-center gap-2 rounded-2xl bg-fg px-4 py-3.5 font-semibold text-bg"
                >
                  <FileDown className="size-4" /> Download Resume
                </a>
              </motion.li>
            </motion.ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
