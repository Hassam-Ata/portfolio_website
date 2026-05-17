import { motion } from "framer-motion";
import { Github, Linkedin, Mail, ArrowUpRight } from "lucide-react";

export function Contact() {
  return (
    <section
      id="contact"
      className="border-b-[3px] border-ink bg-ink text-paper relative overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="inline-flex items-center gap-2 font-mono text-xs border-[3px] border-paper bg-ink px-2 py-1 mb-6">
          <span>//</span> 06 · <span className="bg-acid text-ink px-1">CONTACT</span>
        </div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-display font-black tracking-[-0.04em] leading-[0.85] text-6xl sm:text-8xl lg:text-[10rem]"
        >
          LET'S
          <br />
          <span className="bg-acid text-ink px-3">BUILD.</span>
        </motion.h2>

        <p className="mt-6 max-w-2xl text-lg font-mono">
          Open to full-time roles, contract work, and serious side projects. Backend, full-stack, or
          AI-flavored — I'm listening.
        </p>

        <div className="mt-10 grid sm:grid-cols-3 gap-4">
          {[
            {
              Icon: Mail,
              label: "EMAIL",
              value: "hassam.ata@example.com",
              href: "mailto:hassam.ata@example.com",
            },
            { Icon: Github, label: "GITHUB", value: "@hassamata", href: "https://github.com" },
            {
              Icon: Linkedin,
              label: "LINKEDIN",
              value: "/in/hassamata",
              href: "https://linkedin.com",
            },
          ].map(({ Icon, label, value, href }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              className="group border-[3px] border-paper bg-ink hover:bg-acid hover:text-ink p-5 transition-colors"
            >
              <div className="flex items-center justify-between">
                <Icon className="w-5 h-5" />
                <ArrowUpRight className="w-5 h-5 group-hover:rotate-45 transition-transform" />
              </div>
              <div className="font-mono text-xs mt-6 opacity-70 group-hover:opacity-100">
                {label}
              </div>
              <div className="font-display font-bold text-xl mt-1">{value}</div>
            </a>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t-[3px] border-paper/30 flex flex-wrap justify-between gap-4 font-mono text-xs">
          <span>© 2026 HASSAM ATA · KARACHI / PK</span>
          <span>BUILT WITH REACT + TAILWIND · NO FRAMEWORKS HARMED</span>
        </div>
      </div>
    </section>
  );
}
