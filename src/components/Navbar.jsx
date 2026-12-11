import { useState, useEffect } from "react";
import { HiMenuAlt3, HiX } from "react-icons/hi";

const navLinks = [
  { name: "About", href: "#about", id: "about" },
  { name: "Skills", href: "#skills", id: "skills" },
  { name: "Work", href: "#projects", id: "projects" },
  { name: "Credentials", href: "#certifications", id: "certifications" },
  { name: "Contact", href: "#contact", id: "contact" },
];

function Navbar() {
  const [open, setOpen] = useState(false);
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => {
      const total = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      if (total > 0) setProgress((window.scrollY / total) * 100);

      const pos = window.scrollY + 220;
      let current = "";
      navLinks.forEach((l) => {
        const el = document.getElementById(l.id);
        if (el && el.offsetTop <= pos) current = l.id;
      });
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="section-container flex items-center justify-between py-4">
        <a href="#top" aria-label="Arosha Sampath home" className="font-display text-2xl font-medium italic tracking-tight text-bone">
          arosha<span className="text-ember">.</span>
        </a>

        <nav aria-label="Main navigation" className="hidden rounded-full border border-bone/10 bg-ink/70 p-1.5 backdrop-blur-xl md:block">
          <ul className="flex items-center gap-1 text-sm font-medium">
            {navLinks.map((item) => (
              <li key={item.id}>
                <a
                  href={item.href}
                  className={`block rounded-full px-4 py-1.5 transition-all duration-300 ${
                    active === item.id ? "bg-bone text-ink" : "text-bone-dim hover:text-bone"
                  }`}
                >
                  {item.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a href="#contact" className="hidden items-center gap-2 rounded-full bg-ember px-5 py-2 text-sm font-semibold text-ink transition hover:bg-saffron md:inline-flex">
          Let&rsquo;s talk
        </a>

        <button
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation menu"
          aria-expanded={open}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-bone/20 bg-ink/80 text-2xl backdrop-blur md:hidden"
        >
          {open ? <HiX /> : <HiMenuAlt3 />}
        </button>
      </div>

      <div className="h-[2px] bg-ember transition-[width] duration-150" style={{ width: `${progress}%` }} role="progressbar" aria-valuenow={Math.round(progress)} aria-valuemin="0" aria-valuemax="100" />

      {open && (
        <div className="fixed inset-0 -z-10 flex flex-col justify-center bg-ink px-8 md:hidden">
          <ul className="space-y-2">
            {navLinks.map((item, i) => (
              <li key={item.id}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex items-baseline gap-4 border-b border-bone/10 py-4 font-display text-4xl font-light"
                >
                  <span className="font-mono text-xs text-ember">0{i + 1}</span>
                  {item.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}

export default Navbar;

