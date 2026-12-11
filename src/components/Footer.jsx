import { FaGithub, FaLinkedin } from "react-icons/fa";
import { HiOutlineMail } from "react-icons/hi";

const links = [
  { href: "https://github.com/aroshasampath", label: "GitHub", icon: <FaGithub />, external: true },
  { href: "https://www.linkedin.com/in/aroshasampath", label: "LinkedIn", icon: <FaLinkedin />, external: true },
  { href: "mailto:aroshasampath2004@gmail.com", label: "Email", icon: <HiOutlineMail />, external: false },
];

function Footer() {
  return (
    <footer role="contentinfo" className="border-t border-bone/10">
      <div className="section-container flex flex-col items-center justify-between gap-5 py-6 text-xs text-bone-mute md:flex-row">
        <div className="flex items-center gap-3">
          <span className="font-display text-lg italic text-bone">
            arosha<span className="text-ember">.</span>
          </span>
          <span className="hidden h-3 w-px bg-bone/20 sm:block" />
          <p>&copy; {new Date().getFullYear()} Arosha Sampath</p>
        </div>

        <ul className="flex items-center gap-5 font-medium text-bone-dim">
          {links.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                target={l.external ? "_blank" : undefined}
                rel="noopener noreferrer"
                aria-label={`Arosha Sampath on ${l.label}`}
                className="flex items-center gap-1.5 transition hover:text-ember"
              >
                {l.icon} {l.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}

export default Footer;
