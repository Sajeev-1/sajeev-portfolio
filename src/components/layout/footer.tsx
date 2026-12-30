import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { Mail } from "lucide-react";
import { navLinks, profile } from "@/data/portfolio";

export function Footer() {
  const socials = [
    { href: profile.github, label: "GitHub", icon: FaGithub },
    { href: profile.linkedin, label: "LinkedIn", icon: FaLinkedinIn },
    { href: `mailto:${profile.email}`, label: "Email", icon: Mail },
  ];

  return (
    <footer className="relative border-t border-line">
      <div
        aria-hidden
        className="bg-accent-gradient absolute inset-x-0 top-0 h-px opacity-60 mask-fade-x"
      />
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-6 py-14 md:flex-row md:items-start md:justify-between">
        <div className="max-w-sm">
          <a href="#top" className="font-display text-2xl font-bold text-fg">
            {profile.name}
            <span className="text-gradient">.</span>
          </a>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            {profile.role} based in {profile.location}. Open to internships, collaborations
            and new challenges.
          </p>
          <div className="mt-6 flex gap-2">
            {socials.map(({ href, label, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                aria-label={label}
                className="grid size-10 place-items-center rounded-full border border-line bg-card text-muted transition-all hover:-translate-y-1 hover:border-line-strong hover:text-fg"
              >
                <Icon className="size-4" />
              </a>
            ))}
          </div>
        </div>

        <nav aria-label="Footer">
          <p className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-muted">Navigate</p>
          <ul className="grid grid-cols-2 gap-x-10 gap-y-2.5 text-sm">
            {navLinks.map((link) => (
              <li key={link.id}>
                <a href={`#${link.id}`} className="text-muted transition-colors hover:text-fg">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-6 py-6 text-xs text-muted sm:flex-row">
          <p>© {profile.name}. All rights reserved.</p>
          <p>
            Built with <span className="text-fg">Next.js</span>,{" "}
            <span className="text-fg">Tailwind CSS</span> &amp;{" "}
            <span className="text-fg">Motion</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
