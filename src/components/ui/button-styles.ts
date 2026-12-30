import { cn } from "@/lib/utils";

const base =
  "group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full px-6 py-3 text-sm font-semibold transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-1 disabled:pointer-events-none disabled:opacity-60";

const variants = {
  primary:
    "bg-fg text-bg shadow-[0_0_0_1px_var(--line-strong),0_8px_30px_-6px_var(--glow)] hover:shadow-[0_0_0_1px_var(--accent-1),0_10px_40px_-4px_color-mix(in_oklab,var(--accent-1)_45%,transparent)]",
  secondary: "glass text-fg hover:border-line-strong hover:bg-card-hover",
  ghost: "text-muted hover:text-fg",
} as const;

export function buttonClass(variant: keyof typeof variants = "primary", className?: string) {
  return cn(base, variants[variant], className);
}
