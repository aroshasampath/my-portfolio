import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaGithub, FaArrowRight, FaPlus, FaRobot, FaShieldAlt, FaFlag, FaServer, FaCodeBranch, FaWallet } from "react-icons/fa";
import portfolioImg from "../assets/portfolio.jpg";
import crystalBeautyImg from "../assets/crystal-beauty.jpg";
import cyberscanImg from "../assets/cyberscanImage.jpg";

const projects = [
  {
    title: "Nexora AI Office",
    badge: "AI & Full-Stack",
    category: "fullstack",
    description:
      "An autonomous, cloud-first AI business organization platform with a Next.js executive control center, a Cloudflare Workers runtime, Google Gemini as the AI engine, and authorized VAPT operations.",
    highlights: [
      "Multi-tenant Next.js (App Router) & TypeScript control center",
      "Cloudflare Workers API, RBAC, tool gateway & scheduled agent ticks",
      "Supabase PostgreSQL with Row Level Security & append-only audit logs",
    ],
    tech: ["TypeScript", "Next.js", "Cloudflare Workers", "Gemini API", "Supabase"],
    github: "https://github.com/aroshasampath/Nexora-AI-Office",
    Icon: FaRobot,
  },
  {
    title: "PhishX.AI",
    badge: "AI Security",
    category: "security",
    description:
      "A phishing detection platform that analyses emails, URLs, domains, attachments and screenshots using rule-based intelligence, Tesseract OCR and heuristic scoring.",
    highlights: [
      "Email header (SPF/DKIM/DMARC) & EML parsing, attachment scanning",
      "Lookalike-domain and Punycode attack detection",
      "Screenshot OCR and a combined 0\u2013100 risk score",
    ],
    tech: ["Python", "JavaScript", "Tesseract OCR", "HTML/CSS"],
    github: "https://github.com/aroshasampath/PhishX.AI",
    Icon: FaShieldAlt,
  },
  {
    title: "CyberLearn CTF",
    badge: "Penetration Testing",
    category: "security",
    description:
      "A progressive six-stage Capture The Flag platform built for the IE3132 Penetration Testing module at SLIIT \u2014 steganography, web flaws, cryptography, forensics, networking and Linux security.",
    highlights: [
      "Six chained challenges with flag verification & stage unlocking",
      "Account management and artefact-investigation workflow",
      "Flask, Jinja2 and SQLite, analysed from a Kali Linux environment",
    ],
    tech: ["Python", "Flask", "SQLite", "Jinja2", "Kali Linux"],
    github: "https://github.com/aroshasampath/cyberlearnCTF",
    Icon: FaFlag,
  },
  {
    title: "DVWA DevSecOps Pipeline",
    badge: "DevSecOps",
    category: "security",
    description:
      "An automated DevSecOps CI/CD pipeline around Damn Vulnerable Web Application, combining SAST scanning, containerisation and shift-left security checks.",
    highlights: [
      "CodeQL & ShiftLeft static analysis workflows",
      "Docker image build pipeline via GitHub Actions",
      "Automated pytest verification checks",
    ],
    tech: ["GitHub Actions", "CodeQL", "Docker", "ShiftLeft", "PHP"],
    github: "https://github.com/aroshasampath/DVWA-DevSecOps-Security-Pipeline",
    Icon: FaCodeBranch,
  },
  {
    title: "CyberScan Pro",
    badge: "Cyber Security",
    category: "security",
    description:
      "A Python vulnerability assessment suite with a GUI dashboard for network and service reconnaissance, built for educational and authorized testing.",
    highlights: [
      "Multi-threaded port scanning & banner grabbing",
      "HTTP security-header analysis with risk classification",
      "TXT, CSV, HTML and PDF report export",
    ],
    tech: ["Python", "CustomTkinter", "Sockets", "Multi-threading", "ReportLab"],
    github: "https://github.com/aroshasampath/Python-based-vulnerability-scanner",
    image: cyberscanImg,
  },
  {
    title: "LendFlow",
    badge: "Full-Stack MERN",
    category: "fullstack",
    description:
      "A mobile-first MERN application for peer-to-peer loan management, repayment tracking, immutable financial auditing and real-time portfolio analytics.",
    highlights: [
      "MFA, JWT auth and cookie rotation, with STRIDE threat modelling",
      "Idempotent repayments and an immutable audit trail",
      "Real-time dashboard and notification engine",
    ],
    tech: ["React", "Node.js", "Express", "MongoDB", "JWT & MFA"],
    github: "https://github.com/aroshasampath/LendFlow",
    Icon: FaWallet,
  },
  {
    title: "Secure TCP Server",
    badge: "Network Security",
    category: "security",
    description:
      "A concurrent multiprocess TCP server in C with a Python client, built for IE2102 Network Programming with salted password hashing, session tokens and audit logging.",
    highlights: [
      "Concurrent clients through fork() and waitpid()",
      "Salted hashing, session tokens, rate limiting & lockout",
      "Audit log of IP, port, PID, user and commands",
    ],
    tech: ["C", "Python", "TCP Sockets", "Linux Syscalls", "Makefile"],
    github: "https://github.com/aroshasampath/tcp-server-with-authentication",
    Icon: FaServer,
  },
  {
    title: "Crystal Beauty",
    badge: "Full-Stack MERN",
    category: "fullstack",
    description:
      "A full-stack e-commerce app with customer shopping flows, role-based access, Supabase image storage and an admin portal for products, users and orders.",
    highlights: [
      "Password hashing and protected sessions",
      "Admin dashboard for products, users and orders",
      "REST API on MongoDB with Supabase storage",
    ],
    tech: ["React", "Node.js", "Express", "MongoDB", "Supabase"],
    github: "https://github.com/aroshasampath/crystal-frontend",
    liveUrl: "https://crystal-frontend-ashen.vercel.app",
    image: crystalBeautyImg,
  },
  {
    title: "This Portfolio",
    badge: "Web Development",
    category: "fullstack",
    description:
      "The site you are looking at \u2014 React, Tailwind and Framer Motion, designed from scratch with an editorial look and full SEO support.",
    highlights: ["Hand-built editorial design system", "JSON-LD structured data & Open Graph", "Framer Motion transitions"],
    tech: ["React", "Tailwind CSS", "Framer Motion", "SEO"],
    github: "https://github.com/aroshasampath/my-portfolio",
    liveUrl: "https://aroshasampathportfolio.vercel.app",
    image: portfolioImg,
  },
];

const filters = [
  { label: "All", value: "all" },
  { label: "Security", value: "security" },
  { label: "Full-stack & AI", value: "fullstack" },
];

const tiles = ["bg-ember text-ink", "bg-saffron text-ink", "bg-bone text-ink", "bg-ink-700 text-ember"];

function Projects() {
  const [filter, setFilter] = useState("all");
  const [open, setOpen] = useState(0);

  const list = filter === "all" ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="projects" aria-label="Selected work" className="py-32">
      <div className="section-container">
        <div className="mb-12 grid gap-6 lg:grid-cols-12">
          <p className="eyebrow lg:col-span-3">(03) &mdash; Selected work</p>
          <div className="lg:col-span-9">
            <h2 className="display text-4xl leading-tight md:text-6xl">
              Things I&rsquo;ve <span className="italic text-ember">built</span> &amp; <span className="italic text-saffron">broken</span>
            </h2>
            <div className="mt-8 flex flex-wrap gap-2">
              {filters.map((f) => (
                <button
                  key={f.value}
                  onClick={() => {
                    setFilter(f.value);
                    setOpen(0);
                  }}
                  className={`rounded-full border px-5 py-2 text-sm font-medium transition-all duration-300 ${
                    filter === f.value ? "border-bone bg-bone text-ink" : "border-bone/20 text-bone-dim hover:border-bone/60 hover:text-bone"
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <ul className="border-t border-bone/15">
          {list.map((p, i) => {
            const isOpen = open === i;
            return (
              <li key={p.title} className="border-b border-bone/15">
                <button
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  aria-expanded={isOpen}
                  className="group flex w-full items-center gap-4 py-6 text-left md:gap-8 md:py-8"
                >
                  <span className="w-8 font-mono text-xs text-bone-mute md:w-12">{String(i + 1).padStart(2, "0")}</span>
                  <span className={`flex-1 font-display text-3xl font-light transition-all duration-300 md:text-5xl ${isOpen ? "italic text-ember" : "group-hover:translate-x-2 group-hover:text-saffron"}`}>
                    {p.title}
                  </span>
                  <span className="hidden font-mono text-[11px] uppercase tracking-[0.18em] text-bone-mute md:block">{p.badge}</span>
                  <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-bone/20 text-xs transition-all duration-300 ${isOpen ? "rotate-45 border-ember bg-ember text-ink" : "group-hover:border-saffron group-hover:text-saffron"}`}>
                    <FaPlus />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="grid gap-10 pb-12 pl-12 md:grid-cols-12 md:pl-20">
                        <div className="md:col-span-7">
                          <p className="text-lg leading-relaxed text-bone-dim">{p.description}</p>
                          <ul className="mt-6 space-y-2.5">
                            {p.highlights.map((h) => (
                              <li key={h} className="flex gap-3 text-sm text-bone">
                                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-saffron" />
                                {h}
                              </li>
                            ))}
                          </ul>
                          <div className="mt-6 flex flex-wrap gap-2">
                            {p.tech.map((t) => (
                              <span key={t} className="rounded-full border border-bone/15 px-3 py-1 font-mono text-[11px] text-bone-dim">
                                {t}
                              </span>
                            ))}
                          </div>
                          <div className="mt-8 flex flex-wrap gap-3">
                            <a href={p.github} target="_blank" rel="noopener noreferrer" className="btn-solid !py-3">
                              <FaGithub /> Source code
                            </a>
                            {p.liveUrl && (
                              <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="btn-line !py-3">
                                Live site <FaArrowRight className="text-xs" />
                              </a>
                            )}
                          </div>
                        </div>

                        <div className="md:col-span-5">
                          {p.image ? (
                            <img src={p.image} alt={`${p.title} preview`} loading="lazy" decoding="async" className="aspect-[16/10] w-full rounded-2xl border border-bone/15 object-cover object-top" />
                          ) : (
                            <div className={`relative flex aspect-[16/10] items-center justify-center overflow-hidden rounded-2xl ${tiles[i % tiles.length]}`}>
                              <span className="absolute -bottom-6 -right-2 font-display text-[9rem] italic leading-none opacity-15">{p.title[0]}</span>
                              <p.Icon className="relative text-7xl" />
                            </div>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>

        <p className="mt-10 text-sm text-bone-mute">
          More on{" "}
          <a href="https://github.com/aroshasampath" target="_blank" rel="noopener noreferrer" className="text-bone underline decoration-ember underline-offset-4 hover:text-ember">
            github.com/aroshasampath
          </a>
        </p>
      </div>
    </section>
  );
}

export default Projects;

