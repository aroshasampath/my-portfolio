import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaGithub,
  FaCheckCircle,
  FaExternalLinkAlt,
  FaShieldAlt,
  FaFlag,
  FaRobot,
  FaServer,
  FaCodeBranch,
  FaWallet,
} from "react-icons/fa";
import portfolioImg from "../assets/portfolio.png";
import crystalBeautyImg from "../assets/crystal-beauty.png";
import cyberscanImg from "../assets/cyberscanImage.png";

const projects = [
  {
    title: "Nexora AI Office",
    badge: "AI & Full-Stack",
    category: "fullstack",
    description:
      "An autonomous, cloud-first AI business organization platform featuring a Next.js executive control center, Cloudflare Workers runtime, Google Gemini AI engine, and authorized VAPT operations.",
    highlights: [
      "Multi-tenant Next.js (App Router) & TypeScript executive control center",
      "Cloudflare Workers API, RBAC, Tool Gateway & scheduled agent ticks",
      "Supabase PostgreSQL with Row Level Security & append-only audit logs",
    ],
    tech: ["TypeScript", "Next.js", "Cloudflare Workers", "Gemini API", "Supabase"],
    github: "https://github.com/aroshasampath/Nexora-AI-Office",
    icon: <FaRobot className="text-4xl text-cyan-400" />,
    accent: "from-cyan-500/20 via-teal-500/10 to-slate-950",
  },
  {
    title: "PhishX.AI – Phishing Detection Platform",
    badge: "AI Security",
    category: "security",
    description:
      "An AI-powered cybersecurity phishing detection system that analyzes emails, URLs, domains, attachments, and screenshots using rule-based intelligence, Tesseract OCR, and heuristic scoring.",
    highlights: [
      "Email header (SPF/DKIM/DMARC), EML parsing & attachment scanning",
      "URL & domain intelligence with lookalike & Punycode attack detection",
      "Screenshot OCR extraction & 0–100 combined AI risk scoring engine",
    ],
    tech: ["Python", "JavaScript", "Tesseract OCR", "HTML/CSS", "NLP Heuristics"],
    github: "https://github.com/aroshasampath/PhishX.AI",
    icon: <FaShieldAlt className="text-4xl text-green-400" />,
    accent: "from-green-500/20 via-cyan-500/10 to-slate-950",
  },
  {
    title: "CyberLearn CTF Platform",
    badge: "Penetration Testing",
    category: "security",
    description:
      "A progressive 6-stage educational Capture The Flag (CTF) platform developed for IE3132 Penetration Testing at SLIIT, covering steganography, web flaws, cryptography, forensics, and Linux security.",
    highlights: [
      "Six progressive security challenges with flag verification & stage unlocking",
      "Complete user account management & artefact investigation workflow",
      "Built with Python Flask, Jinja2, SQLite & Kali Linux environments",
    ],
    tech: ["Python", "Flask", "SQLite", "Jinja2", "Kali Linux"],
    github: "https://github.com/aroshasampath/cyberlearnCTF",
    icon: <FaFlag className="text-4xl text-cyan-400" />,
    accent: "from-cyan-500/20 via-emerald-500/10 to-slate-950",
  },
  {
    title: "DVWA DevSecOps Security Pipeline",
    badge: "DevSecOps",
    category: "security",
    description:
      "An automated DevSecOps CI/CD security pipeline built around Damn Vulnerable Web Application (DVWA), integrating SAST scanning, containerization, and shift-left security checks.",
    highlights: [
      "Automated CodeQL & ShiftLeft static security analysis workflows",
      "Containerized Docker build & image security pipeline via GitHub Actions",
      "Automated pytest security & vulnerability verification checks",
    ],
    tech: ["GitHub Actions", "CodeQL", "Docker", "ShiftLeft", "PHP / Python"],
    github: "https://github.com/aroshasampath/DVWA-DevSecOps-Security-Pipeline",
    icon: <FaCodeBranch className="text-4xl text-teal-400" />,
    accent: "from-teal-500/20 via-cyan-500/10 to-slate-950",
  },
  {
    title: "CyberScan Pro Vulnerability Scanner",
    badge: "Cyber Security",
    category: "security",
    description:
      "A modern Python-based vulnerability assessment suite equipped with a GUI dashboard for proactive network and service reconnaissance.",
    highlights: [
      "Multi-threaded socket port scanning & banner grabbing",
      "HTTP security header analysis & CVE detection",
      "Automated TXT, CSV, HTML, & PDF report generation",
    ],
    tech: ["Python", "CustomTkinter", "Sockets", "Multi-threading", "ReportLab"],
    github: "https://github.com/aroshasampath/Python-based-vulnerability-scanner",
    image: cyberscanImg,
  },
  {
    title: "LendFlow – Loan Management System",
    badge: "Full-Stack MERN",
    category: "fullstack",
    description:
      "An enterprise-grade, mobile-first MERN stack application for peer-to-peer loan management, repayment tracking, immutable financial auditing, and real-time portfolio analytics.",
    highlights: [
      "MFA, JWT authentication & cookie rotation with STRIDE threat modeling",
      "Idempotent repayment tracking & immutable financial audit trail",
      "Responsive Fintech UI/UX with real-time dashboard & notifications",
    ],
    tech: ["React", "Node.js", "Express", "MongoDB", "JWT & MFA"],
    github: "https://github.com/aroshasampath/LendFlow",
    icon: <FaWallet className="text-4xl text-green-400" />,
    accent: "from-emerald-500/20 via-teal-500/10 to-slate-950",
  },
  {
    title: "Secure Multiprocess TCP Server",
    badge: "Network Security",
    category: "security",
    description:
      "A concurrent multiprocess TCP server in C with a Python client built for IE2102 Network Programming, featuring salted password hashing, session tokens, and audit logging.",
    highlights: [
      "Concurrent client handling using Linux fork() and waitpid() syscalls",
      "Salted password hashing, session tokens, rate limiting & login lockout",
      "Persistent audit logging recording IP, port, PID, user & commands",
    ],
    tech: ["C", "Python", "TCP Sockets", "Linux Syscalls", "Makefile"],
    github: "https://github.com/aroshasampath/tcp-server-with-authentication",
    icon: <FaServer className="text-4xl text-cyan-400" />,
    accent: "from-cyan-500/20 via-blue-500/10 to-slate-950",
  },
  {
    title: "Crystal Beauty E-Commerce Platform",
    badge: "Full-Stack MERN",
    category: "fullstack",
    description:
      "A full-stack e-commerce web application with customer shopping flows, role-based access control, Supabase image storage, and an administrative management portal.",
    highlights: [
      "Secure user authentication with password hashing & session control",
      "Admin dashboard for product, user, and order management",
      "RESTful backend API with MongoDB & Supabase storage integration",
    ],
    tech: ["React", "Node.js", "Express", "MongoDB", "Supabase"],
    github: "https://github.com/aroshasampath/crystal-frontend",
    liveUrl: "https://crystal-frontend-ashen.vercel.app",
    image: crystalBeautyImg,
  },
  {
    title: "Personal Portfolio Website",
    badge: "Web Development",
    category: "fullstack",
    description:
      "A high-performance, cyber-themed portfolio engineered with React and Tailwind CSS, featuring smooth micro-animations and complete SEO optimization.",
    highlights: [
      "Responsive cyber-inspired aesthetic & glassmorphism",
      "Structured data JSON-LD schema & Open Graph support",
      "Interactive Framer Motion layouts and transitions",
    ],
    tech: ["React", "Tailwind CSS", "Framer Motion", "SEO & UI/UX"],
    github: "https://github.com/aroshasampath/my-portfolio",
    liveUrl: "https://aroshasampathportfolio.vercel.app",
    image: portfolioImg,
  },
];

const categories = [
  { label: "All Projects", value: "all" },
  { label: "Cyber Security & DevSecOps", value: "security" },
  { label: "Full-Stack & AI", value: "fullstack" },
];

function Projects() {
  const [selectedCategory, setSelectedCategory] = useState("all");

  const filteredProjects =
    selectedCategory === "all"
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  return (
    <section id="projects" aria-label="Featured Projects" className="border-b border-cyan-500/10 py-24 bg-slate-950">
      <div className="section-container">
        
        {/* Header */}
        <div className="mb-8 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-cyan-400">Portfolio</p>
            <h2 className="text-3xl font-extrabold tracking-tight text-white md:text-4xl lg:text-5xl">
              Featured{" "}
              <span className="bg-gradient-to-r from-cyan-400 via-teal-300 to-green-400 bg-clip-text text-transparent">
                security &amp; web projects
              </span>
            </h2>
          </div>
          <p className="max-w-md text-sm text-slate-400 leading-relaxed">
            Hands-on software solutions combining practical cybersecurity defense tools, DevSecOps pipelines, AI platforms, and full-stack applications.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="mb-10 flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setSelectedCategory(cat.value)}
              className={`rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition-all duration-200 ${
                selectedCategory === cat.value
                  ? "bg-cyan-400 text-slate-950 shadow-[0_0_15px_rgba(34,211,238,0.35)] scale-105"
                  : "border border-cyan-500/20 bg-slate-900/70 text-slate-300 hover:border-cyan-400/50 hover:text-white"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Project Cards Grid */}
        <motion.div layout className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.article
                layout
                key={project.title}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.35 }}
                className="group cyber-border glow-box flex flex-col justify-between rounded-3xl bg-slate-900/80 p-6 backdrop-blur-md transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_10px_30px_rgba(34,211,238,0.15)]"
              >
                <div>
                  {/* Image or Cyber Icon Header Container */}
                  <div className="relative mb-5 h-48 overflow-hidden rounded-2xl border border-cyan-500/20 bg-slate-950">
                    {project.image ? (
                      <img
                        src={project.image}
                        alt={`${project.title} - Project Showcase by Arosha Sampath`}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className={`relative flex h-full w-full flex-col items-center justify-center bg-gradient-to-br ${project.accent || "from-cyan-500/20 to-slate-950"}`}>
                        <div className="absolute inset-0 cyber-grid opacity-25"></div>
                        <div className="relative z-10 flex h-20 w-20 items-center justify-center rounded-2xl border border-cyan-500/30 bg-slate-950/90 shadow-[0_0_25px_rgba(34,211,238,0.2)] transition-transform duration-500 group-hover:scale-110">
                          {project.icon}
                        </div>
                        <span className="relative z-10 mt-3 text-[11px] font-mono uppercase tracking-widest text-slate-400">
                          {project.tech[0]} • {project.tech[1]}
                        </span>
                      </div>
                    )}
                    <div className="absolute top-3 right-3 z-10">
                      <span className="rounded-full border border-cyan-400/40 bg-slate-950/90 px-3 py-1 text-xs font-semibold text-cyan-400 backdrop-blur-md">
                        {project.badge}
                      </span>
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="mb-3 text-xl font-bold text-white transition group-hover:text-cyan-400">
                    {project.title}
                  </h3>

                  {/* Description */}
                  <p className="mb-4 text-sm leading-relaxed text-slate-300">
                    {project.description}
                  </p>

                  {/* Highlights List */}
                  <div className="mb-5 space-y-1.5 border-t border-b border-cyan-500/10 py-3.5">
                    {project.highlights.map((h, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs text-slate-300">
                        <FaCheckCircle className="mt-0.5 shrink-0 text-green-400" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  {/* Tech Pills */}
                  <div className="mb-6 flex flex-wrap gap-1.5">
                    {project.tech.map((item, i) => (
                      <span
                        key={i}
                        className="rounded-lg border border-cyan-500/15 bg-slate-950 px-2.5 py-1 text-xs font-medium text-slate-300"
                      >
                        {item}
                      </span>
                    ))}
                  </div>

                  {/* Action CTAs */}
                  <div className="flex gap-2.5">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${project.title} source code on GitHub`}
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-green-400/30 bg-slate-950/80 py-2.5 text-sm font-semibold text-green-400 transition-all duration-200 hover:border-cyan-400 hover:bg-slate-900 hover:text-cyan-400"
                    >
                      <FaGithub className="text-base" />
                      <span>GitHub</span>
                    </a>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Visit ${project.title} live deployment`}
                        className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-cyan-500/30 bg-cyan-500/10 px-4 py-2.5 text-sm font-semibold text-cyan-400 transition-all duration-200 hover:border-cyan-400 hover:bg-cyan-500/20"
                      >
                        <FaExternalLinkAlt className="text-xs" />
                        <span>Live</span>
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}

export default Projects;
