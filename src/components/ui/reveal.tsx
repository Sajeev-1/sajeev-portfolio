"use client";

import { motion, type HTMLMotionProps } from "motion/react";

type RevealProps = HTMLMotionProps<"div"> & {
  delay?: number;
  /** Direction the element travels in from. */
  from?: "up" | "down" | "left" | "right" | "none";
  distance?: number;
};

const offsets = (from: RevealProps["from"], d: number) => {
  switch (from) {
    case "down":
      return { y: -d };
    case "left":
      return { x: -d };
    case "right":
      return { x: d };
    case "none":
      return {};
    default:
      return { y: d };
  }
};

/** Fades + slides children in once they scroll into view. */
export function Reveal({
  children,
  delay = 0,
  from = "up",
  distance = 28,
  ...props
}: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, filter: "blur(8px)", ...offsets(from, distance) }}
      whileInView={{ opacity: 1, filter: "blur(0px)", x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      {...props}
    >
      {children}
    </motion.div>
  );
}

/** Parent/child variants for staggered lists. */
export const staggerParent = (stagger = 0.08, delayChildren = 0) => ({
  hidden: {},
  show: { transition: { staggerChildren: stagger, delayChildren } },
});

export const staggerChild = {
  hidden: { opacity: 0, y: 16, filter: "blur(4px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
  },
};
