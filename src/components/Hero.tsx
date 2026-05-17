import { motion } from "framer-motion";
import { Github, Linkedin, Mail, ArrowRight, Download } from "lucide-react";

const ascii = `   __ __                                 _____    __        
  / // /___ ____ ___ ___ ___ ___ _    _  / ___/   / /__ _    
 / _  / __ '/ ___/ ___/ __ '/ __ '/   / / / __ \\ / __/(_)   
/_//_/\\__,_/____/____/\\__,_/\\__,_/   /_/_/\\____//_/  (_)    `;

export function Hero() {
  return (
    <section id="hero" className="relative border-b-[3px] border-ink overflow-hidden py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-6 ">
        {/* LEFT */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 self-start border-ink bg-acid px-3 py-1.5 font-mono text-xs font-bold shadow-brutal-sm"
          >
            <span className="w-2 h-2 rounded-full bg-ink animate-blink" />
            AVAILABLE FOR WORK · KARACHI, PK
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="font-display font-black tracking-[-0.04em] leading-[0.85] text-[10vw] sm:text-[7vw] lg:text-[6.5vw]"
          >
            HASSAM ATA
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.15 }}
            className="font-mono text-sm sm:text-base tracking-tight"
          >
            <span className="bg-ink text-paper border-brutal px-2 py-0.5 mr-2">MERN</span>
            <span className="bg-ink text-paper border-brutal px-2 py-0.5 mr-2">NEXT.JS</span>
            <span className="bg-ink text-paper border-brutal px-2 py-0.5">NESTJS</span>
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="max-w-xl text-lg sm:text-xl leading-snug"
          >
            I build <span className="bg-acid px-1">scalable full-stack applications</span>,
            AI-powered platforms, and modern backend systems that don't break under pressure.
          </motion.p>

          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 bg-ink text-paper px-5 py-3 border-brutal font-mono text-sm font-bold shadow-brutal hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-brutal-sm transition-all"
            >
              VIEW PROJECTS <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 bg-ink text-paper px-5 py-3 border-brutal font-mono text-sm font-bold shadow-brutal hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-brutal-sm transition-all"
            >
              CONTACT ME
            </a>
            <a
              href="/Hassam_Ata_Resume.pdf"
              download
              className="inline-flex items-center gap-2 bg-ink text-paper px-5 py-3 border-brutal font-mono text-sm font-bold shadow-brutal hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-brutal-sm transition-all"
            >
              <Download className="w-4 h-4" /> RESUME
            </a>
          </div>

          <div className="flex items-center gap-3 pt-4">
            {[
              { Icon: Github, href: "https://github.com/Hassam-Ata", label: "GH" },
              { Icon: Linkedin, href: "https://www.linkedin.com/in/hassam-ata/", label: "IN" },
              { Icon: Mail, href: "mailto:hassam@example.com", label: "EM" },
            ].map(({ Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                className="w-12 h-12 grid place-items-center border-ink bg-paper text-ink hover:bg-acid hover:-rotate-3 transition-all shadow-brutal-sm"
                aria-label={label}
              >
                <Icon className="w-5 h-5" />
              </a>
            ))}
          </div>
        </div>

        {/* RIGHT terminal card */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          <motion.div
            initial={{ opacity: 0, x: 20, rotate: 2 }}
            animate={{ opacity: 1, x: 0, rotate: 1 }}
            className="border-brutal-thick bg-paper shadow-brutal-lg noise"
          >
            <div className="flex items-center justify-between px-3 py-2 border-b-[3px] border-paper bg-ink text-paper font-mono text-xs">
              <div className="flex gap-1.5">
                <span className="w-3 h-3 border-[2px] border-paper" />
                <span className="w-3 h-3 border-[2px] border-paper bg-acid" />
                <span className="w-3 h-3 border-[2px] border-paper" />
              </div>
              <span>~ /dev/hassam</span>
              <span>zsh</span>
            </div>
            <div className="p-4 sm:p-5 font-mono text-[13px] leading-relaxed bg-ink text-paper">
              <p>
                <span className="text-muted-foreground">$</span> whoami
              </p>
              <p className="pl-3">→ hassam.ata // software engineer</p>
              <p className="mt-2">
                <span className="text-muted-foreground">$</span> cat stack.json
              </p>
              <pre className="pl-3 whitespace-pre-wrap">{`{
  "frontend": ["next", "react", "ts"],
  "backend":  ["node", "nest", "express"],
  "data":     ["postgres", "mongo", "redis"],
  "infra":    ["docker", "kafka"]
}`}</pre>
              <p className="mt-2">
                <span className="text-muted-foreground">$</span> status
                <span className="ml-1 animate-blink">▮</span>
              </p>
              <p className="pl-3 bg-acid inline-block px-1 mt-1">building → shipping → repeat</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
