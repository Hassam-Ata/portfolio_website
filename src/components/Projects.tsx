import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import { SectionLabel } from "./SectionLabel";

const projects = [
  {
    name: "SenseAi",
    tagline: "AI Career Platform",
    stack: ["Next.js", "TypeScript", "Inngest", "Neon", "Clerk", "Gemini AI"],
    features: [
      "AI resume + cover letter generation",
      "Interview prep with LLM feedback",
      "Automated background jobs via Inngest",
      "Robust PostgreSQL architecture",
    ],
    accent: true,
  },
  {
    name: "LinkLens",
    tagline: "AI URL Shortener",
    stack: ["Next.js", "NextAuth", "Drizzle ORM", "Gemini AI"],
    features: [
      "URL shortening + QR generation",
      "Analytics dashboard",
      "AI-powered malicious URL detection",
      "JWT authentication",
    ],
  },
  {
    name: "Event-Driven Platform",
    tagline: "Distributed Backend System",
    stack: ["NestJS", "PostgreSQL", "Redis", "Kafka", "Docker"],
    features: [
      "API Gateway with service routing",
      "Event-driven architecture",
      "Kafka-based async communication",
      "Fully Dockerized infrastructure",
    ],
    accent: true,
  },
];

export function Projects() {
  return (
    <section id="projects" className="border-b-[3px] border-ink">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionLabel id="03" title="Projects Built" />

        <div className="grid lg:grid-cols-3 gap-6">
          {projects.map((p, i) => (
            <motion.article
              key={p.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.08 }}
              className={`group relative  shadow-brutal-lg flex flex-col ${
                p.accent ? "bg-ink border-brutal" : "bg-ink border-brutal"
              } hover:-translate-y-2 hover:rotate-[-0.5deg] transition-all noise`}
            >
              <div className="flex items-start justify-between p-5  ">
                <div className="font-mono text-xs">PROJECT // {String(i + 1).padStart(2, "0")}</div>
                <div className="font-display font-black text-6xl leading-none -mt-2 -mr-1">
                  {String(i + 1).padStart(2, "0")}
                </div>
              </div>

              <div className="p-5 flex-1 flex flex-col">
                <h3 className="font-display font-black text-3xl tracking-tight">{p.name}</h3>
                <p className="font-mono text-xs uppercase tracking-wider mt-1">{p.tagline}</p>

                <ul className="mt-5 space-y-1.5 text-sm flex-1">
                  {p.features.map((f) => (
                    <li key={f} className="flex gap-2">
                      <span className="font-mono">→</span>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {p.stack.map((s) => (
                    <span
                      key={s}
                      className="font-mono text-[10px] border-brutal  px-1.5 py-0.5 bg-ink"
                    >
                      {s}
                    </span>
                  ))}
                </div>

                <div className="mt-5 flex gap-2">
                  <a
                    href="#"
                    className="flex-1 inline-flex items-center justify-center gap-1.5 bg-ink text-paper px-3 py-2 border-[3px] border-ink font-mono text-xs font-bold hover:bg-paper hover:text-ink transition-colors"
                  >
                    <ExternalLink className="w-3 h-3" /> LIVE
                  </a>
                  <a
                    href="#"
                    className="flex-1 inline-flex items-center justify-center gap-1.5 bg-ink text-paper px-3 py-2 border-[3px] border-ink font-mono text-xs font-bold hover:bg-paper hover:text-ink transition-colors"
                  >
                    <Github className="w-3 h-3" /> CODE
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
