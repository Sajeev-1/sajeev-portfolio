import type { IconType } from "react-icons";
import { FaAws, FaJava } from "react-icons/fa";
import {
  SiBootstrap,
  SiClaude,
  SiCss,
  SiCursor,
  SiDocker,
  SiExpress,
  SiFirebase,
  SiFramer,
  SiGit,
  SiGithub,
  SiGithubcopilot,
  SiGitlab,
  SiGooglemaps,
  SiHtml5,
  SiJavascript,
  SiLaravel,
  SiMongodb,
  SiMysql,
  SiNestjs,
  SiNextdotjs,
  SiNodedotjs,
  SiNpm,
  SiPhp,
  SiPnpm,
  SiPostgresql,
  SiPostman,
  SiPython,
  SiRadixui,
  SiReact,
  SiReacthookform,
  SiReactquery,
  SiShadcnui,
  SiSpringboot,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
  SiVite,
  SiVitest,
  SiWindsurf,
  SiZod,
} from "react-icons/si";
import { TbApi, TbCode } from "react-icons/tb";
import { VscVscode } from "react-icons/vsc";
import { cn } from "@/lib/utils";

/** `color: undefined` means the logo uses the current text colour (for black or white brand marks). */
type TechMeta = { icon: IconType; color?: string };

const TECH: Record<string, TechMeta> = {
  javascript: { icon: SiJavascript, color: "#F7DF1E" },
  typescript: { icon: SiTypescript, color: "#3178C6" },
  java: { icon: FaJava, color: "#ED8B00" },
  python: { icon: SiPython, color: "#3776AB" },
  php: { icon: SiPhp, color: "#777BB4" },
  html5: { icon: SiHtml5, color: "#E34F26" },
  css3: { icon: SiCss, color: "#1572B6" },
  react: { icon: SiReact, color: "#61DAFB" },
  "react.js": { icon: SiReact, color: "#61DAFB" },
  "next.js": { icon: SiNextdotjs },
  "tailwind css": { icon: SiTailwindcss, color: "#06B6D4" },
  bootstrap: { icon: SiBootstrap, color: "#7952B3" },
  "node.js": { icon: SiNodedotjs, color: "#5FA04E" },
  laravel: { icon: SiLaravel, color: "#FF2D20" },
  "nest.js": { icon: SiNestjs, color: "#E0234E" },
  nestjs: { icon: SiNestjs, color: "#E0234E" },
  "express.js": { icon: SiExpress },
  "spring boot": { icon: SiSpringboot, color: "#6DB33F" },
  "restful apis": { icon: TbApi, color: "#8B5CF6" },
  mysql: { icon: SiMysql, color: "#4479A1" },
  postgresql: { icon: SiPostgresql, color: "#4169E1" },
  mongodb: { icon: SiMongodb, color: "#47A248" },
  "mongodb atlas": { icon: SiMongodb, color: "#47A248" },
  firebase: { icon: SiFirebase, color: "#FFCA28" },
  supabase: { icon: SiSupabase, color: "#3FCF8E" },
  claude: { icon: SiClaude, color: "#D97757" },
  cursor: { icon: SiCursor },
  "github copilot": { icon: SiGithubcopilot },
  windsurf: { icon: SiWindsurf },
  git: { icon: SiGit, color: "#F05032" },
  github: { icon: SiGithub },
  gitlab: { icon: SiGitlab, color: "#FC6D26" },
  "vs code": { icon: VscVscode, color: "#007ACC" },
  postman: { icon: SiPostman, color: "#FF6C37" },
  npm: { icon: SiNpm, color: "#CB3837" },
  pnpm: { icon: SiPnpm, color: "#F69220" },
  docker: { icon: SiDocker, color: "#2496ED" },
  vite: { icon: SiVite, color: "#646CFF" },
  "shadcn/ui": { icon: SiShadcnui },
  "tanstack query": { icon: SiReactquery, color: "#FF4154" },
  vitest: { icon: SiVitest, color: "#6E9F18" },
  "aws s3": { icon: FaAws, color: "#FF9900" },
  "google maps api": { icon: SiGooglemaps, color: "#4285F4" },
  zod: { icon: SiZod, color: "#3E67B1" },
  "framer motion": { icon: SiFramer },
  "react hook form": { icon: SiReacthookform, color: "#EC5990" },
  "radix ui": { icon: SiRadixui },
};

/** "React 19" -> "react", "Next.js 16" -> "next.js" */
function normalize(name: string) {
  return name
    .toLowerCase()
    .replace(/\s+\d+(\.\d+)*$/, "")
    .trim();
}

export function getTech(name: string): TechMeta {
  return TECH[normalize(name)] ?? { icon: TbCode };
}

export function TechIcon({
  name,
  className,
  colored = true,
}: {
  name: string;
  className?: string;
  colored?: boolean;
}) {
  const { icon: Icon, color } = getTech(name);
  return (
    <Icon
      aria-hidden
      className={cn("size-4 shrink-0", className)}
      style={colored && color ? { color } : undefined}
    />
  );
}
