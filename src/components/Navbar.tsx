import { useEffect, useState } from "react";

const links = [
  { id: "experience", label: "EXPERIENCE" },
  { id: "projects", label: "PROJECTS" },
  { id: "stack", label: "STACK" },
  { id: "education", label: "EDUCATION" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      const h = document.documentElement;
      const total = h.scrollHeight - h.clientHeight;
      setProgress(total > 0 ? (window.scrollY / total) * 100 : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 bg-ink border-b-[3px] border-ink transition-shadow ${
        scrolled ? "shadow-brutal-sm" : ""
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
        <a
          href="#hero"
          className="font-display font-black text-xl tracking-tight flex items-center gap-2"
        >
          <span className="inline-block w-3 h-3 bg-acid border-[2px] border-ink" />
          HASSAM<span className="text-muted-foreground">.ATA</span>
        </a>
        <nav className="hidden md:flex items-center gap-1 font-mono text-xs">
          {links.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              className="px-3 py-2 border-[2px] border-brutal hover:border-paper hover:bg-acid transition-colors"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <a
          href="/Hassam_Ata_Resume.pdf"
          download
          className="hidden md:inline-block font-mono text-xs px-3 py-2 bg-ink text-paper  border-brutal hover:bg-acid hover:text-ink transition-colors"
        >
          RESUME.PDF
        </a>
        <button
          className="md:hidden border-brutal px-3 py-1 font-mono text-xs"
          onClick={() => setOpen((v) => !v)}
          aria-label="Menu"
        >
          {open ? "CLOSE" : "MENU"}
        </button>
      </div>
      {open && (
        <div className="md:hidden border-t-[3px] border-ink bg-paper">
          <div className="flex flex-col font-mono text-sm">
            {links.map((l) => (
              <a
                key={l.id}
                href={`#${l.id}`}
                onClick={() => setOpen(false)}
                className="px-6 py-3 border-b-[2px] border-ink hover:bg-acid"
              >
                → {l.label}
              </a>
            ))}
            <a href="/Hassam_Ata_Resume.pdf" download className="px-6 py-3 bg-ink text-paper">
              ↓ DOWNLOAD RESUME
            </a>
          </div>
        </div>
      )}
      <div className="h-[3px] bg-stone">
        <div
          className="h-full bg-acid transition-[width] duration-150"
          style={{ width: `${progress}%` }}
        />
      </div>
    </header>
  );
}
