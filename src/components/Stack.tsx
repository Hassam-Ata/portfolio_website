import { motion } from "framer-motion";
import { SectionLabel } from "./SectionLabel";

const categories = [
  { title: "FRONTEND", items: ["React.js", "Next.js", "TypeScript", "Tailwind CSS", "Shadcn UI"] },
  { title: "BACKEND", items: ["Node.js", "Express.js", "NestJS"] },
  { title: "DATABASES", items: ["PostgreSQL", "MongoDB", "Redis", "Prisma"] },
  { title: "DEVOPS", items: ["Docker", "Kafka", "GitHub Actions"] },
];

export function Stack() {
  return (
    <section id="stack" className="border-b-[3px] border-ink ">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <SectionLabel id="04" kicker="TECH-STACK" title="Tools I reach for daily." />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className="border-brutal bg-ink shadow-brutal"
            >
              <div className="flex items-center justify-between px-4 py-2 border-b-[3px] border-ink bg-ink text-paper font-mono text-xs">
                <span>{cat.title}</span>
                <span>[{cat.items.length}]</span>
              </div>
              <ul className="p-3 space-y-1.5 text-ink">
                {cat.items.map((it) => (
                  <li
                    key={it}
                    className="font-mono text-sm border-[2px] border-ink px-2 py-1 bg-paper hover:bg-acid hover:rotate-[-1deg] transition-transform cursor-default"
                  >
                    <span className="text-muted-foreground">$</span> {it}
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
