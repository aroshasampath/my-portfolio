import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { motion } from "framer-motion";
import { FaCopy, FaCheck, FaPaperPlane, FaGithub, FaLinkedin } from "react-icons/fa";

function Contact() {
  const form = useRef(null);
  const [loading, setLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const [copied, setCopied] = useState(false);

  const emailAddress = "aroshasampath2004@gmail.com";

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(emailAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const sendEmail = async (e) => {
    e.preventDefault();
    if (loading || !form.current) return;

    setLoading(true);
    setStatusMessage("");
    setIsSuccess(false);

    try {
      const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
      const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
      const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

      if (!serviceId || !templateId || !publicKey) {
        throw new Error("EmailJS environment variables are missing.");
      }

      await emailjs.sendForm(serviceId, templateId, form.current, { publicKey });

      setIsSuccess(true);
      setStatusMessage("Message sent successfully! I will get back to you soon.");
      form.current.reset();
    } catch (error) {
      console.error("EmailJS error:", error);
      setIsSuccess(false);
      setStatusMessage(error?.text || error?.message || "Failed to send message. Please try again.");
    } finally {
      setLoading(false);
      setTimeout(() => setStatusMessage(""), 6000);
    }
  };

  return (
    <section id="contact" aria-label="Contact" className="py-32">
      <div className="section-container">
        <p className="eyebrow mb-8">(05) &mdash; Contact</p>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="display text-[clamp(3rem,9vw,8rem)] leading-[0.92]"
        >
          Let&rsquo;s build
          <br />
          something <span className="italic text-ember">secure.</span>
        </motion.h2>

        <div className="mt-20 grid gap-16 lg:grid-cols-12">
          <div className="space-y-10 lg:col-span-5">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-bone-mute">Email</p>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="group mt-3 flex items-center gap-3 whitespace-nowrap text-left font-display text-[clamp(1.05rem,4.6vw,1.6rem)] font-light transition-colors hover:text-saffron"
              >
                {emailAddress}
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-bone/20 text-[11px] group-hover:border-saffron">
                  {copied ? <FaCheck className="text-saffron" /> : <FaCopy />}
                </span>
              </button>
              {copied && <p className="mt-2 font-mono text-xs text-saffron">Copied to clipboard</p>}
            </div>

            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-bone-mute">Based in</p>
              <p className="mt-3 text-lg text-bone-dim">Sri Lanka &middot; SLIIT</p>
              <p className="mt-1 text-sm text-saffron">Available for remote &amp; on-site roles</p>
            </div>

            <div className="flex gap-3">
              <a href="https://github.com/aroshasampath" target="_blank" rel="noopener noreferrer" className="btn-line !px-5 !py-3">
                <FaGithub /> GitHub
              </a>
              <a href="https://www.linkedin.com/in/aroshasampath" target="_blank" rel="noopener noreferrer" className="btn-line !px-5 !py-3">
                <FaLinkedin /> LinkedIn
              </a>
            </div>
          </div>

          <form ref={form} onSubmit={sendEmail} aria-label="Contact form" className="space-y-8 lg:col-span-7">
            <div className="grid gap-8 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="font-mono text-[11px] uppercase tracking-[0.2em] text-bone-mute">
                  Name
                </label>
                <input id="contact-name" type="text" name="name" placeholder="Your name" autoComplete="name" required className="field" />
              </div>
              <div>
                <label htmlFor="contact-email" className="font-mono text-[11px] uppercase tracking-[0.2em] text-bone-mute">
                  Email
                </label>
                <input id="contact-email" type="email" name="from_email" placeholder="you@example.com" autoComplete="email" required className="field" />
              </div>
            </div>
            <div>
              <label htmlFor="contact-subject" className="font-mono text-[11px] uppercase tracking-[0.2em] text-bone-mute">
                Subject
              </label>
              <input id="contact-subject" type="text" name="subject" placeholder="Internship / collaboration" required className="field" />
            </div>
            <div>
              <label htmlFor="contact-message" className="font-mono text-[11px] uppercase tracking-[0.2em] text-bone-mute">
                Message
              </label>
              <textarea id="contact-message" rows="4" name="message" placeholder="Tell me about your idea..." required className="field resize-none" />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center gap-3 rounded-full bg-ember px-9 py-4 font-semibold text-ink transition-all duration-300 hover:gap-4 hover:bg-saffron disabled:cursor-not-allowed disabled:opacity-60"
            >
              <span>{loading ? "Sending..." : "Send message"}</span>
              <FaPaperPlane className="text-xs" />
            </button>

            {statusMessage && (
              <p className={`rounded-2xl border p-4 text-sm font-medium ${isSuccess ? "border-saffron/40 bg-saffron/10 text-saffron" : "border-ember/40 bg-ember/10 text-ember"}`}>
                {statusMessage}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;

