import { motion } from "framer-motion";
import { SectionLabel } from "./SectionLabel";

const highlights = [
  "AI-POWERED APPLICATIONS",
  "BACKEND SYSTEMS",
  "MICROSERVICES",
  "FULL-STACK DEVELOPMENT",
  "MODERN WEB ARCHITECTURE",
];

const stats = [
  { k: "CGPA", v: "3.6", note: "NED University" },
  { k: "PROJECTS", v: "10+", note: "Full-stack shipped" },
  { k: "SYSTEMS", v: "∞", note: "Scalable & event-driven" },
  { k: "AI INTEG.", v: "✓", note: "LLM + automation" },
];

export function About() {
  return (
    <section id="about" className="border-b-[3px] border-ink">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ">
        <SectionLabel
          id="01"
          kicker="ABOUT"
          title="Building software that feels fast, scalable, and intelligent."
        />

        <div className="grid lg:grid-cols-12 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-7 border-brutal bg-ink p-6 sm:p-8 shadow-brutal noise"
          >
            <p className="text-lg sm:text-xl leading-relaxed">
              Software engineering student and full-stack developer passionate about{" "}
              <span className="bg-acid px-1 font-bold">backend architecture</span>, AI systems,
              scalable applications, and developer-focused experiences.
            </p>
            <p className="mt-4 font-mono text-sm text-muted-foreground">
              I obsess over clean APIs, sharp type systems, and the kind of infrastructure that
              never wakes you up at 3am. Currently studying at NED University while shipping
              production systems.
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {highlights.map((h) => (
                <span
                  key={h}
                  className="font-mono text-[11px] border-brutal px-2 py-1 bg-paper hover:bg-acid hover:-rotate-2 transition-transform"
                >
                  ▸ {h}
                </span>
              ))}
            </div>
          </motion.div>

          <div className="lg:col-span-5 grid grid-cols-2 gap-3">
            {stats.map((s, i) => (
              <motion.div
                key={s.k}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className={`border-brutal p-5 shadow-brutal-sm ${
                  i % 3 === 0 ? "bg-acid" : "bg-paper"
                } hover:-translate-y-1 transition-transform`}
              >
                <div className="font-mono text-[10px] text-muted-foreground">{s.k}</div>
                <div className="font-display font-black text-4xl mt-1">{s.v}</div>
                <div className="font-mono text-[11px] mt-2">{s.note}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
