import { motion } from "framer-motion";
import { SectionLabel } from "./SectionLabel";
import { MapPin, Calendar } from "lucide-react";

const items = [
  {
    company: "GutMapDx",
    role: "MERN Stack Developer",
    duration: "Jan 2026 — Present",
    location: "Karachi, PK",
    tech: ["React.js", "Node.js", "Express", "MongoDB", "WebSockets", "AWS S3"],
    responsibilities: [
      "Maintained admin portal for medical kit operations",
      "Developed scalable UI components and design primitives",
      "Built backend REST APIs powering core workflows",
      "Implemented real-time updates using WebSockets",
      "Worked with cloud-based file handling on AWS S3",
    ],
  },
  {
    company: "NCL — NED",
    role: "Software Engineering Intern",
    duration: "Sept 2024 — Nov 2024",
    location: "Karachi, PK",
    tech: ["React.js", "Node.js", "Express", "MySQL", "Sequelize"],
    responsibilities: [
      "Built STORM MACHINE platform end-to-end",
      "Implemented search and filtering",
      "Developed REST APIs with Sequelize ORM",
      "Managed relational database architecture",
    ],
  },
];

export function Experience() {
  return (
    <section id="experience" className="border-b-[3px] border-ink">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 ">
        <SectionLabel id="02" title="Experience" />

        <div className="relative">
          <div className="absolute left-3 sm:left-5 top-0 bottom-0 w-[3px] bg-ink" />
          <div className="space-y-8">
            {items.map((job, i) => (
              <motion.div
                key={job.company}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                className="relative pl-12 sm:pl-16"
              >
                <div className="absolute left-0 top-3 w-7 h-7 sm:w-11 sm:h-11 grid place-items-center border-ink bg-acid shadow-brutal-sm font-mono font-bold text-xs">
                  {String(i + 1).padStart(2, "0")}
                </div>

                <div className="border-brutal bg-ink shadow-brutal p-6 hover:-rotate-[0.4deg] transition-transform">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="font-display font-black text-2xl sm:text-3xl">
                        {job.company}
                      </h3>
                      <p className="font-mono text-sm mt-1">{job.role}</p>
                    </div>
                    <div className="font-mono text-xs text-paper space-y-1">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-3 h-3" />
                        {job.duration}
                      </div>
                      <div className="flex items-center gap-1.5">
                        <MapPin className="w-3 h-3" />
                        {job.location}
                      </div>
                    </div>
                  </div>

                  <ul className="mt-4 space-y-1.5 text-sm">
                    {job.responsibilities.map((r) => (
                      <li key={r} className="flex gap-2">
                        <span className="font-mono text-acid-foreground">▸</span>
                        <span>{r}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {job.tech.map((t) => (
                      <span
                        key={t}
                        className="font-mono text-[11px] border-brutal px-2 py-0.5 bg-ink"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
