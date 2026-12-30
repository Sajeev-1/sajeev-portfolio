import { Reveal } from "./reveal";
import { cn } from "@/lib/utils";

export function SectionHeading({
  index,
  eyebrow,
  title,
  highlight,
  description,
  align = "left",
  id,
}: {
  index: string;
  eyebrow: string;
  title: string;
  /** Part of the title rendered with the gradient. */
  highlight?: string;
  description?: string;
  align?: "left" | "center";
  id?: string;
}) {
  return (
    <div className={cn("mb-12 md:mb-16", align === "center" && "mx-auto max-w-2xl text-center")}>
      <Reveal>
        <p
          className={cn(
            "mb-4 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-muted",
            align === "center" && "justify-center",
          )}
        >
          <span className="text-gradient font-semibold">{index}</span>
          <span className="h-px w-8 bg-gradient-to-r from-accent-1 to-transparent" aria-hidden />
          {eyebrow}
        </p>
      </Reveal>
      <Reveal delay={0.08}>
        <h2 id={id} className="text-4xl font-bold leading-[1.05] text-fg sm:text-5xl md:text-6xl">
          {title} {highlight && <span className="text-gradient">{highlight}</span>}
        </h2>
      </Reveal>
      {description && (
        <Reveal delay={0.16}>
          <p
            className={cn(
              "mt-5 max-w-2xl text-base leading-relaxed text-muted md:text-lg",
              align === "center" && "mx-auto",
            )}
          >
            {description}
          </p>
        </Reveal>
      )}
    </div>
  );
}
