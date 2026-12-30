import { existsSync } from "node:fs";
import path from "node:path";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Skills } from "@/components/sections/skills";
import { Projects } from "@/components/sections/projects";
import { Education } from "@/components/sections/education";
import { Awards } from "@/components/sections/awards";
import { Contact } from "@/components/sections/contact";
import { BackToTop, CursorGlow, ScrollProgress } from "@/components/ui/scroll-extras";

/** Drop a photo at public/profile.(jpg|jpeg|png|webp) and it replaces the monogram. */
function findProfilePhoto(): string | null {
  for (const file of ["profile.jpg", "profile.jpeg", "profile.png", "profile.webp"]) {
    if (existsSync(path.join(process.cwd(), "public", file))) return `/${file}`;
  }
  return null;
}

export default function Home() {
  const photo = findProfilePhoto();

  return (
    <>
      <ScrollProgress />
      <CursorGlow />
      <Navbar />
      <main id="main" className="relative overflow-x-clip">
        <Hero photo={photo} />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Awards />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
