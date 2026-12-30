"use client";

import { useId } from "react";
import { motion } from "motion/react";
import { Check, MapPin } from "lucide-react";
import type { Project } from "@/data/portfolio";
import { cn } from "@/lib/utils";

/** Abstract, animated mock-UI illustrations for each project (no real data). */

function Window({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="absolute inset-[7%] flex flex-col overflow-hidden rounded-xl border border-white/20 bg-black/35 shadow-2xl backdrop-blur-md">
      <div className="flex items-center gap-1.5 border-b border-white/10 px-3 py-2">
        <span className="size-2 rounded-full bg-red-400/90" />
        <span className="size-2 rounded-full bg-amber-400/90" />
        <span className="size-2 rounded-full bg-emerald-400/90" />
        <span className="ml-2 truncate font-mono text-[10px] text-white/70">{title}</span>
      </div>
      <div className="relative flex-1 p-3">{children}</div>
    </div>
  );
}

const line = "rounded-full bg-white/25";

function ErpPreview() {
  const bars = [38, 62, 45, 78, 56, 88, 70];
  return (
    <Window title="erp / accounting / trial-balance">
      <div className="flex h-full gap-3">
        <div className="hidden w-[22%] flex-col gap-2 sm:flex">
          {["w-full", "w-4/5", "w-11/12", "w-3/4", "w-5/6"].map((w, i) => (
            <span key={i} className={cn("h-2", line, w, i === 1 && "bg-white/60")} />
          ))}
        </div>
        <div className="flex flex-1 flex-col gap-3">
          <div className="grid grid-cols-3 gap-2">
            {["Lending", "Ledger", "Payroll"].map((k) => (
              <div key={k} className="rounded-lg border border-white/10 bg-white/10 p-2">
                <p className="text-[9px] font-medium uppercase tracking-wider text-white/70">{k}</p>
                <span className={cn("mt-1.5 block h-2 w-2/3", line, "bg-white/50")} />
              </div>
            ))}
          </div>
          <div className="flex flex-1 items-end gap-1.5 rounded-lg border border-white/10 bg-white/5 p-2">
            {bars.map((h, i) => (
              <motion.span
                key={i}
                className="flex-1 rounded-t-sm bg-gradient-to-t from-white/40 to-white/80"
                initial={{ height: "8%" }}
                whileInView={{ height: `${h}%` }}
                viewport={{ once: false, amount: 0.5 }}
                transition={{ duration: 0.9, delay: 0.1 + i * 0.07, ease: [0.22, 1, 0.36, 1] }}
              />
            ))}
          </div>
        </div>
      </div>
      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-4 right-4 flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1 text-[10px] font-semibold text-violet-700 shadow-lg"
      >
        <Check className="size-3" /> Debits = Credits
      </motion.div>
    </Window>
  );
}

function KanbanPreview() {
  const cols = ["To do", "In progress", "Done"];
  return (
    <Window title="tc-ticketing / board">
      <div className="grid h-full grid-cols-3 gap-2">
        {cols.map((c, ci) => (
          <div key={c} className="flex flex-col gap-2 rounded-lg bg-white/5 p-2">
            <p className="text-[9px] font-semibold uppercase tracking-wider text-white/75">{c}</p>
            {[0, 1, 2].slice(0, ci === 1 ? 1 : ci === 2 ? 3 : 2).map((k) => (
              <div key={k} className="rounded-md border border-white/10 bg-white/15 p-1.5">
                <span className={cn("block h-1.5 w-4/5", line, "bg-white/45")} />
                <span className={cn("mt-1 block h-1.5 w-1/2", line)} />
              </div>
            ))}
          </div>
        ))}
      </div>
      {/* A card being dragged across columns */}
      <motion.div
        className="absolute left-[6%] top-[46%] w-[28%] rounded-md border border-white/40 bg-white p-1.5 shadow-xl"
        animate={{ x: ["0%", "118%", "118%", "0%"], rotate: [0, 3, 0, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", times: [0, 0.35, 0.8, 1] }}
      >
        <span className="block h-1.5 w-4/5 rounded-full bg-sky-500/80" />
        <span className="mt-1 block h-1.5 w-1/2 rounded-full bg-sky-300/80" />
        <span className="mt-1.5 flex gap-1">
          <span className="h-1.5 w-4 rounded-full bg-amber-400" />
          <span className="h-1.5 w-3 rounded-full bg-emerald-400" />
        </span>
      </motion.div>
    </Window>
  );
}

function MapPreview() {
  const patternId = `streets-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const pins = [
    { x: "22%", y: "30%", d: 0 },
    { x: "62%", y: "22%", d: 0.6 },
    { x: "44%", y: "62%", d: 1.2 },
    { x: "78%", y: "58%", d: 1.8 },
  ];
  return (
    <Window title="nilam-realty / explore">
      <div className="absolute inset-0 overflow-hidden">
        <svg aria-hidden className="absolute inset-0 size-full text-white/20" preserveAspectRatio="none">
          <defs>
            <pattern id={patternId} width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M40 0H0V40" fill="none" stroke="currentColor" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill={`url(#${patternId})`} />
          <motion.path
            d="M0 120 C 80 60, 160 160, 260 90 S 420 40, 520 110"
            fill="none"
            stroke="white"
            strokeOpacity="0.5"
            strokeWidth="3"
            strokeDasharray="6 8"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: false }}
            transition={{ duration: 2.2, ease: "easeInOut" }}
          />
        </svg>
        {pins.map((p, i) => (
          <span key={i} className="absolute" style={{ left: p.x, top: p.y }}>
            <span
              className="absolute -left-3 -top-3 size-6 animate-ping rounded-full bg-white/40"
              style={{ animationDelay: `${p.d}s`, animationDuration: "2.4s" }}
            />
            <MapPin className="relative -ml-2.5 -mt-5 size-5 fill-white text-emerald-600" />
          </span>
        ))}
      </div>
      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-3 left-3 w-[45%] rounded-lg bg-white p-2 shadow-xl"
      >
        <div className="h-8 rounded-md bg-gradient-to-br from-emerald-300 to-cyan-400" />
        <span className="mt-1.5 block h-1.5 w-3/4 rounded-full bg-slate-300" />
        <span className="mt-1 block h-1.5 w-1/2 rounded-full bg-slate-200" />
      </motion.div>
    </Window>
  );
}

export function ProjectPreview({ project, className }: { project: Project; className?: string }) {
  return (
    <div aria-hidden className={cn("relative size-full overflow-hidden", className)}>
      <div className={cn("animate-gradient absolute inset-0 bg-gradient-to-br bg-[length:200%_200%]", project.gradient)} />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(255,255,255,0.35),transparent_45%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.18)_1px,transparent_1px)] [background-size:16px_16px]" />
      {project.preview === "erp" && <ErpPreview />}
      {project.preview === "kanban" && <KanbanPreview />}
      {project.preview === "map" && <MapPreview />}
    </div>
  );
}
