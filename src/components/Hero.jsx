import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { FaGithub, FaLinkedin, FaArrowDown, FaArrowRight } from "react-icons/fa";
import { HiOutlineMail } from "react-icons/hi";
import profileImg from "../assets/profile.jpg";

const stats = [
  { value: "7+", label: "Certifications" },
  { value: "10+", label: "GitHub projects" },
  { value: "SLIIT", label: "BSc (Hons) IT" },
];


const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] },
});

function Hero() {
  return (
    <section id="top" aria-label="Introduction" className="relative overflow-hidden pb-16 pt-24">
      {/* soft warm light */}
      <div className="pointer-events-none absolute -left-40 top-10 h-[480px] w-[480px] rounded-full bg-ember/10 blur-[120px]" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-[380px] w-[380px] rounded-full bg-saffron/10 blur-[120px]" />

      <div className="section-container relative">
        <div className="grid items-center gap-16 lg:grid-cols-12">
          {/* Text */}
          <div className="lg:col-span-7">


            <motion.h1 {...reveal(0.1)} className="display text-[clamp(3.2rem,8.5vw,7.5rem)] leading-[0.88]">
              Arosha
              <br />
              <span className="italic text-ember">Sampath</span>
            </motion.h1>

            <motion.div {...reveal(0.25)} className="mt-6 flex flex-wrap items-baseline gap-x-3 font-display text-2xl font-light text-bone-dim md:text-3xl">
              <span>I&rsquo;m into</span>
              <TypeAnimation
                sequence={["cyber security", 1800, "DevSecOps", 1800, "secure full-stack apps", 1800, "AI threat detection", 1800]}
                wrapper="span"
                speed={55}
                repeat={Infinity}
                className="italic text-saffron"
              />
            </motion.div>

            <motion.p {...reveal(0.35)} className="mt-6 max-w-xl text-lg leading-relaxed text-bone-dim">
              Undergraduate at SLIIT who attacks systems to understand them, then builds software that holds up under attack &mdash; from CTF platforms and phishing detectors to full-stack products.
            </motion.p>

            <motion.div {...reveal(0.45)} className="mt-8 flex flex-wrap gap-3">
              <a href="#projects" className="btn-solid">
                See my work <FaArrowRight className="text-xs" />
              </a>
              <a href="/aroshasampathpremathilaka_cv.pdf" download className="btn-line">
                Download CV
              </a>
            </motion.div>

            <motion.div {...reveal(0.55)} className="mt-9 flex flex-wrap items-center gap-x-10 gap-y-6 border-t border-bone/10 pt-6">
              <div className="flex gap-3">
                {[
                  { href: "https://github.com/aroshasampath", label: "GitHub", icon: <FaGithub /> },
                  { href: "https://www.linkedin.com/in/aroshasampath", label: "LinkedIn", icon: <FaLinkedin /> },
                  { href: "mailto:aroshasampath2004@gmail.com", label: "Email", icon: <HiOutlineMail /> },
                ].map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target={s.href.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    aria-label={`Arosha Sampath on ${s.label}`}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-bone/20 text-lg text-bone-dim transition-all duration-300 hover:-translate-y-1 hover:border-ember hover:bg-ember hover:text-ink"
                  >
                    {s.icon}
                  </a>
                ))}
              </div>
              <dl className="flex gap-8">
                {stats.map((s) => (
                  <div key={s.label}>
                    <dt className="sr-only">{s.label}</dt>
                    <dd className="font-display text-3xl font-light leading-none">{s.value}</dd>
                    <p className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-bone-mute">{s.label}</p>
                  </div>
                ))}
              </dl>
            </motion.div>
          </div>

          {/* Portrait */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto w-full max-w-[420px] lg:col-span-5" style={{ width: "min(100%, 420px, calc((100vh - 150px) * 0.848))" }}
          >
            <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-t-[999px] rounded-b-3xl bg-ember" />
            <div style={{ aspectRatio: "863 / 1017" }} className="relative overflow-hidden rounded-t-[999px] rounded-b-3xl border border-bone/20 bg-ink-700">
              <img
                src={profileImg}
                alt="Portrait of Arosha Sampath"
                loading="eager"
                className="h-full w-full object-cover grayscale contrast-110 transition duration-700 hover:grayscale-0"
              />
            </div>

            {/* rotating seal */}
            <div className="absolute -left-10 top-20 h-28 w-28">
              <div className="absolute inset-0 rounded-full bg-ink" />
              <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full animate-spin-slow" aria-hidden="true">
                <defs>
                  <path id="seal" d="M50,50 m-36,0 a36,36 0 1,1 72,0 a36,36 0 1,1 -72,0" />
                </defs>
                <text className="fill-bone font-mono" style={{ fontSize: "8.4px", letterSpacing: "2.4px" }}>
                  <textPath href="#seal">CYBER SECURITY • FULL-STACK •</textPath>
                </text>
              </svg>
              <div className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-saffron text-ink">
                <FaArrowDown />
              </div>
            </div>
          </motion.div>
        </div>
      </div>

    </section>
  );
}

export default Hero;

