import { motion } from "framer-motion";
import { FaArrowUpRightFromSquare } from "react-icons/fa6";

const certifications = [
  {
    title: "Certified Ethical Hacker (CEH)",
    issuer: "Pearson",
    year: "2026 February 14",
    description:
      "Completed the Certified Ethical Hacker (CEH) specialization, gaining foundational knowledge in ethical hacking, security techniques, and cyber defense strategies.",
    skills: ["AI Security", "Cloud Computing", "Cryptography", "Encryption", "Network Security"],
    link: "https://coursera.org/share/c5ece3394c6b359b7f23724cf5f742f8",
  },
  {
    title: "Cybersecurity in the AI Era",
    issuer: "University of Maryland (Coursera)",
    year: "2026 January 16",
    description:
      "Completed a specialization focused on cybersecurity challenges in the AI era, covering governance, privacy, risk management, and protection of critical systems from both technical and policy perspectives.",
    skills: [
      "Cybersecurity",
      "AI Security",
      "Risk Management",
      "Privacy",
      "Critical Systems Protection",
    ],
    link: "https://coursera.org/share/9ce926cd4e36a7022b19c452a91cfaac",
  },
  {
    title: "CompTIA Security+ Certification (SY0-701): The Total Course",
    issuer: "Packt (Coursera)",
    year: "2026",
    description:
      "Completed an in-depth Security+ (SY0-701) course covering core cybersecurity domains including risk management, cryptography, secure network architecture, and incident response with hands-on practical labs.",
    skills: [
      "Cybersecurity Fundamentals",
      "Risk Management",
      "Cryptography",
      "Network Security",
      "Incident Response",
      "Cloud Security",
    ],
    link: "https://coursera.org/share/6f5b042a60b4393059b82c668e16ffdf",
  },
  {
    title: "ISC2 Essentials of Cloud Certificate",
    issuer: "ISC2 (Coursera)",
    year: "2026",
    description:
      "Gained foundational knowledge in cloud computing and cloud security, including secure cloud adoption, risk awareness, and best practices for protecting cloud-based systems.",
    skills: [
      "Cloud Computing",
      "Cloud Security",
      "Risk Awareness",
      "Secure Cloud Practices",
    ],
    link: "https://coursera.org/share/1f8c25b3cc4d4c1b6c57572b6e14eeb2",
  },
  {
    title: "Network Automation Engineering Fundamentals",
    issuer: "Cisco (Coursera)",
    year: "2026",
    description:
      "Learned the fundamentals of network automation including APIs, Ansible, and DevOps practices for managing and automating modern network infrastructures.",
    skills: ["Network Automation", "APIs", "Ansible", "DevOps", "NetDevOps"],
    link: "https://coursera.org/share/5e4e233c74e762ccf0d31ea854c5eb63",
  },
  {
    title: "Cyber Security: Security of AI",
    issuer: "Macquarie University (Coursera)",
    year: "2026",
    description:
      "Explored the security challenges of AI systems, including threats, vulnerabilities, and techniques for building secure and trustworthy AI applications.",
    skills: ["AI Security", "Cybersecurity", "Threat Analysis", "Secure AI Systems"],
    link: "https://coursera.org/share/ee814b664e97f0e54e8a675a0cc1f308",
  },
  {
    title: "Certified Information Systems Security Professional (CISSP)",
    issuer: "Infosec (Coursera)",
    year: "2026",
    description:
      "Covered core CISSP domains including security architecture, risk management, network security, and identity & access management.",
    skills: [
      "Security Architecture",
      "Risk Management",
      "Network Security",
      "IAM",
      "Security Operations",
    ],
    link: "https://coursera.org/share/5a593dcfdc662f6b1b25f54c813bea8c",
  },
];

function Certifications() {
  return (
    <section id="certifications" aria-label="Certifications" className="border-t border-bone/10 bg-ink-800/40 py-32">
      <div className="section-container">
        <div className="mb-14 grid gap-6 lg:grid-cols-12">
          <p className="eyebrow lg:col-span-3">(04) &mdash; Credentials</p>
          <div className="flex flex-wrap items-end justify-between gap-4 lg:col-span-9">
            <h2 className="display text-4xl leading-tight md:text-6xl">
              Certified <span className="italic text-saffron">learning</span>
            </h2>
            <p className="font-display text-7xl font-light italic leading-none text-ember">0{certifications.length}</p>
          </div>
        </div>

        <ul className="border-t border-bone/15">
          {certifications.map((c, i) => (
            <motion.li
              key={c.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (i % 4) * 0.06 }}
              className="border-b border-bone/15"
            >
              <a
                href={c.link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Verify ${c.title} from ${c.issuer}`}
                className="group grid items-start gap-3 py-7 transition-colors hover:bg-ink-700/60 md:grid-cols-12 md:gap-6 md:px-4"
              >
                <span className="font-mono text-xs text-bone-mute md:col-span-2 md:pt-2">{c.year}</span>
                <div className="md:col-span-7">
                  <h3 className="font-display text-2xl font-light leading-snug transition-colors group-hover:text-ember md:text-3xl">{c.title}</h3>
                  <p className="mt-1 text-sm font-semibold text-saffron">{c.issuer}</p>
                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-bone-dim">{c.description}</p>
                </div>
                <div className="flex flex-wrap items-start justify-between gap-4 md:col-span-3 md:flex-col md:items-end">
                  <div className="flex flex-wrap gap-1.5 md:justify-end">
                    {c.skills.slice(0, 3).map((s) => (
                      <span key={s} className="rounded-full border border-bone/15 px-2.5 py-0.5 font-mono text-[10px] text-bone-dim">
                        {s}
                      </span>
                    ))}
                  </div>
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-bone/20 text-xs transition-all duration-300 group-hover:border-ember group-hover:bg-ember group-hover:text-ink">
                    <FaArrowUpRightFromSquare />
                  </span>
                </div>
              </a>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default Certifications;

