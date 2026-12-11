import { motion } from "framer-motion";

const principles = [
  {
    title: "Offense informs defense",
    desc: "Penetration testing, CTF design and vulnerability research \u2014 understanding how things break so I can build them not to.",
  },
  {
    title: "Security in the pipeline",
    desc: "DevSecOps habits: SAST with CodeQL, containerised builds and automated checks wired into CI/CD.",
  },
  {
    title: "Products, not just scripts",
    desc: "Full-stack work in React, Next.js, Node and TypeScript with proper auth, audit trails and clean UX.",
  },
];

function About() {
  return (
    <section id="about" aria-label="About Arosha Sampath" className="py-32">
      <div className="section-container">
        <div className="grid gap-12 lg:grid-cols-12">
          <p className="eyebrow lg:col-span-3">(01) &mdash; About</p>

          <div className="lg:col-span-9">
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.8 }}
              className="display text-3xl leading-[1.2] md:text-5xl"
            >
              I&rsquo;m a <span className="italic text-saffron">BSc (Hons) IT</span> student at SLIIT, specialising in{" "}
              <span className="italic text-ember">cyber security</span>. I like breaking things to learn how to protect them &mdash; then building
              software that ships secure by default.
            </motion.p>

            <div className="mt-14 grid gap-8 text-bone-dim md:grid-cols-2">
              <p className="leading-relaxed">
                My interests sit between ethical hacking, network defence and secure software engineering. University coursework gives me the
                fundamentals; late-night side projects on GitHub &mdash; scanners, a phishing detector, a CTF platform, a DevSecOps pipeline &mdash; give me the
                scars.
              </p>
              <p className="leading-relaxed">
                <span className="font-semibold text-bone">The goal:</span> become an industry-ready security professional who can protect
                mission-critical assets and design resilient infrastructure &mdash; and who can also write the code to prove it.
              </p>
            </div>

            <ul className="mt-16 border-t border-bone/15">
              {principles.map((p, i) => (
                <motion.li
                  key={p.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.08 }}
                  className="group grid items-baseline gap-3 border-b border-bone/15 py-7 transition-colors hover:bg-ink-800/60 md:grid-cols-12 md:gap-6 md:px-4"
                >
                  <span className="font-mono text-xs text-ember md:col-span-1">0{i + 1}</span>
                  <h3 className="font-display text-2xl font-light transition-transform duration-300 group-hover:translate-x-2 md:col-span-5">{p.title}</h3>
                  <p className="text-bone-dim md:col-span-6">{p.desc}</p>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;

