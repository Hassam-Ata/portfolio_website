import { motion } from "framer-motion";
import { SectionLabel } from "./SectionLabel";

const courses = [
  "DSA",
  "Operating Systems",
  "OOP",
  "Computer Networks",
  "Software Engineering",
  "DBMS",
];

export function Education() {
  return (
    <section id="education" className="border-b-[3px] border-paper">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <SectionLabel id="05" title="Academic record." />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="border-brutal-thick bg-ink shadow-brutal-lg noise"
        >
          <div className="p-6 sm:p-10">
            <div className="lg:col-span-1">
              <p className="font-mono text-xs text-muted">INSTITUTION</p>
              <h3 className="font-display font-black text-3xl sm:text-4xl mt-1 leading-tight">
                NED University of Engineering and Technology
              </h3>
              <p className="font-mono text-sm mt-3">B.E. in Software Engineering</p>
              <span>2022 — 2026</span>
              <div className="mt-8">
                <p className="font-mono text-xs text-muted mb-3">RELEVANT COURSEWORK</p>
                <div className="flex flex-wrap gap-2">
                  {courses.map((c) => (
                    <span
                      key={c}
                      className="font-mono text-xs border-brutal px-2.5 py-1 bg-ink hover:bg-acid transition-colors"
                    >
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* <div className="border-brutal bg-acid p-5 shadow-brutal-sm self-start">
              <p className="font-mono text-xs">CUMULATIVE GPA</p>
              <p className="font-display font-black text-7xl leading-none mt-2">3.6</p>
              <p className="font-mono text-xs mt-2">/ 4.00</p>
              <div className="mt-5 pt-4  border-ink font-mono text-[11px] space-y-1">
                <div className="flex justify-between"><span>STATUS</span><span>ACTIVE</span></div>
                <div className="flex justify-between"><span>EXPECTED</span><span>2026</span></div>
                <div className="flex justify-between"><span>STANDING</span><span>DEAN'S LIST</span></div>
              </div>
            </div> */}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
