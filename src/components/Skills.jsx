import { motion } from "framer-motion";

const groups = [
  {
    title: "Security",
    tone: "text-ember",
    items: [
      "Ethical Hacking",
      "Penetration Testing",
      "Web & Network Security",
      "Vulnerability Assessment",
      "DevSecOps & SAST",
      "CTF & Digital Forensics",
      "Phishing & Threat Analysis",
    ],
  },
  {
    title: "Build",
    tone: "text-saffron",
    items: ["React", "Next.js", "TypeScript", "Node.js & Express", "MongoDB / MERN", "Python & Flask", "C & Sockets", "SQL", "Java"],
  },
  {
    title: "Platforms",
    tone: "text-ember",
    items: ["Linux & Bash", "Docker", "GitHub Actions", "Cloudflare Workers", "Supabase", "Splunk", "Git & GitHub", "VS Code"],
  },
  {
    title: "Mindset",
    tone: "text-saffron",
    items: ["Problem solving", "Critical thinking", "Teamwork", "Communication", "Time management", "Continuous learning"],
  },
];

function Skills() {
  return (
    <section id="skills" aria-label="Skills" className="border-t border-bone/10 bg-ink-800/40 py-32">
      <div className="section-container">
        <div className="mb-16 grid gap-6 lg:grid-cols-12">
          <p className="eyebrow lg:col-span-3">(02) &mdash; Toolkit</p>
          <h2 className="display text-4xl leading-tight md:text-6xl lg:col-span-9">
            What I work <span className="italic text-saffron">with</span>
          </h2>
        </div>

        <div className="grid gap-px overflow-hidden rounded-3xl border border-bone/10 bg-bone/10 sm:grid-cols-2 lg:grid-cols-4">
          {groups.map((g, gi) => (
            <motion.div
              key={g.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: gi * 0.08 }}
              className="bg-ink p-8 transition-colors duration-300 hover:bg-ink-700"
            >
              <p className="font-mono text-xs text-bone-mute">0{gi + 1}</p>
              <h3 className={`mt-3 font-display text-3xl font-light italic ${g.tone}`}>{g.title}</h3>
              <ul className="mt-8 space-y-3">
                {g.items.map((s) => (
                  <li key={s} className="group flex items-center gap-3 text-bone-dim transition-all duration-300 hover:translate-x-1 hover:text-bone">
                    <span className="h-px w-3 bg-bone-mute transition-all duration-300 group-hover:w-5 group-hover:bg-ember" />
                    {s}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;

