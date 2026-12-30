"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Check, Copy, FileText, Mail, Send } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { profile } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { buttonClass } from "@/components/ui/button-styles";

function CopyEmail() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };
  return (
    <button
      type="button"
      onClick={copy}
      aria-label={copied ? "Email copied" : "Copy email address"}
      className="relative grid size-10 shrink-0 place-items-center rounded-full border border-line bg-card text-muted transition-colors hover:border-line-strong hover:text-fg"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={copied ? "ok" : "copy"}
          initial={{ scale: 0.4, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.4, opacity: 0 }}
          transition={{ duration: 0.18 }}
        >
          {copied ? <Check className="size-4 text-emerald-500" /> : <Copy className="size-4" />}
        </motion.span>
      </AnimatePresence>
      <AnimatePresence>
        {copied && (
          <motion.span
            role="status"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            className="absolute -top-9 right-0 whitespace-nowrap rounded-lg bg-fg px-2.5 py-1 text-xs font-medium text-bg"
          >
            Copied!
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
}

const inputClass =
  "peer w-full rounded-2xl border border-line bg-card px-4 pb-2.5 pt-6 text-fg outline-none transition-all placeholder:text-transparent focus:border-accent-1 focus:bg-card-hover focus:shadow-[0_0_0_4px_color-mix(in_oklab,var(--accent-1)_18%,transparent)]";

const labelClass =
  "pointer-events-none absolute left-4 top-4 origin-left text-sm text-muted transition-all duration-200 peer-focus:top-2 peer-focus:text-xs peer-focus:text-accent-1 peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-xs";

function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const subject = `Portfolio inquiry from ${form.name}`;
    const body = `${form.message}\n\n— ${form.name}\n${form.email}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  const update =
    (key: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [key]: e.target.value }));

  return (
    <form onSubmit={onSubmit} className="flex h-full flex-col gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="relative">
          <input
            id="name"
            name="name"
            required
            autoComplete="name"
            placeholder="Your name"
            value={form.name}
            onChange={update("name")}
            className={inputClass}
          />
          <label htmlFor="name" className={labelClass}>
            Your name
          </label>
        </div>
        <div className="relative">
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="Your email"
            value={form.email}
            onChange={update("email")}
            className={inputClass}
          />
          <label htmlFor="email" className={labelClass}>
            Your email
          </label>
        </div>
      </div>
      <div className="relative flex-1">
        <textarea
          id="message"
          name="message"
          required
          rows={6}
          placeholder="Your message"
          value={form.message}
          onChange={update("message")}
          className={`${inputClass} h-full min-h-40 resize-none`}
        />
        <label htmlFor="message" className={labelClass}>
          Your message
        </label>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <AnimatePresence mode="wait">
          {sent ? (
            <motion.p
              key="sent"
              role="status"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="inline-flex items-center gap-2 text-sm text-emerald-600 dark:text-emerald-400"
            >
              <Check className="size-4" /> Opening your email app…
            </motion.p>
          ) : (
            <motion.p key="hint" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-xs text-muted">
              Opens your email client with the message pre-filled.
            </motion.p>
          )}
        </AnimatePresence>
        <motion.button whileTap={{ scale: 0.96 }} type="submit" className={buttonClass("primary")}>
          Send message
          <Send className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </motion.button>
      </div>
    </form>
  );
}

export function Contact() {
  const links = [
    {
      href: profile.linkedin,
      label: "LinkedIn",
      handle: profile.linkedinHandle,
      icon: FaLinkedinIn,
      tint: "group-hover:text-[#0A66C2]",
    },
    {
      href: profile.github,
      label: "GitHub",
      handle: `@${profile.githubHandle}`,
      icon: FaGithub,
      tint: "group-hover:text-fg",
    },
  ];

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative py-28 md:py-36">
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-0 left-1/4 -z-10 size-[36rem] rounded-full bg-violet-500/10 blur-[140px]"
      />
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          id="contact-title"
          index="06"
          eyebrow="Contact"
          title="Let's build"
          highlight="something together."
          description="Whether it's an internship opportunity, a project collaboration or just a chat about tech, my inbox is always open. I'll get back to you as soon as I can."
        />

        <div className="grid gap-5 lg:grid-cols-5">
          <div className="flex flex-col gap-5 lg:col-span-2">
            <Reveal>
              <SpotlightCard className="p-6">
                <div className="flex items-center gap-4">
                  <span className="bg-accent-gradient grid size-12 shrink-0 place-items-center rounded-2xl text-white shadow-lg">
                    <Mail className="size-5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs uppercase tracking-wider text-muted">Email</p>
                    <a
                      href={`mailto:${profile.email}`}
                      className="block truncate font-medium text-fg transition-colors hover:text-accent-1"
                    >
                      {profile.email}
                    </a>
                  </div>
                  <CopyEmail />
                </div>
              </SpotlightCard>
            </Reveal>

            {links.map(({ href, label, handle, icon: Icon, tint }, i) => (
              <Reveal key={label} delay={0.08 * (i + 1)}>
                <a href={href} target="_blank" rel="noopener noreferrer" className="group block">
                  <SpotlightCard className="p-6">
                    <div className="flex items-center gap-4">
                      <span className="grid size-12 shrink-0 place-items-center rounded-2xl border border-line bg-card text-muted transition-colors">
                        <Icon className={`size-5 transition-colors ${tint}`} />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="text-xs uppercase tracking-wider text-muted">{label}</p>
                        <p className="truncate font-medium text-fg">{handle}</p>
                      </div>
                      <ArrowUpRight className="size-5 text-muted transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-fg" />
                    </div>
                  </SpotlightCard>
                </a>
              </Reveal>
            ))}

            <Reveal delay={0.24}>
              <div className="flex items-start gap-3 rounded-3xl border border-dashed border-line-strong p-6 text-sm text-muted">
                <FileText className="mt-0.5 size-4 shrink-0 text-accent-2" />
                <p>
                  <span className="font-medium text-fg">References available on request.</span>{" "}
                  Prefer the full picture?{" "}
                  <a href={profile.cv} download className="font-medium text-accent-1 underline-offset-4 hover:underline">
                    Download my CV
                  </a>
                  .
                </p>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="lg:col-span-3">
            <SpotlightCard className="h-full p-6 sm:p-8">
              <ContactForm />
            </SpotlightCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
