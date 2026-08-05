import { motion } from "motion/react";
import { Eyebrow } from "./Reveal";
import { BookOpen, Atom, Calculator, Landmark, HeartHandshake } from "lucide-react";

const SUBJECTS = [
  {
    title: "STEM & Natural Sciences",
    desc: "NGSS-aligned lab guides, molecular modeling activities, and step-by-step experiment worksheets.",
    icon: Atom,
    color: "text-sky-500 border-sky-500/30 bg-sky-500/10",
    tags: ["Biology", "Chemistry", "Physics", "AP Science"],
  },
  {
    title: "Mathematics & Algebra",
    desc: "Equation derivation sheets, graph analysis problems, and auto-graded math assessment keys.",
    icon: Calculator,
    color: "text-indigo-500 border-indigo-500/30 bg-indigo-500/10",
    tags: ["Algebra I & II", "Geometry", "Calculus", "Statistics"],
  },
  {
    title: "Humanities & Literature",
    desc: "Socratic discussion prompts, text analysis grids, essay rubrics, and vocabulary building.",
    icon: BookOpen,
    color: "text-purple-500 border-purple-500/30 bg-purple-500/10",
    tags: ["English ELA", "World Literature", "Creative Writing", "AP Lang"],
  },
  {
    title: "History & Social Studies",
    desc: "Primary source document sets (DBQs), historical timeline activities, and civics debates.",
    icon: Landmark,
    color: "text-amber-500 border-amber-500/30 bg-amber-500/10",
    tags: ["World History", "US History", "Civics & Government", "Economics"],
  },
  {
    title: "Special Ed & ELL / ESL Support",
    desc: "Built-in differentiation tiers, IEP accommodation notes, and simplified bilingual vocabulary grids.",
    icon: HeartHandshake,
    color: "text-emerald-500 border-emerald-500/30 bg-emerald-500/10",
    tags: ["IEP Accommodations", "ESL Vocabulary", "Scaffolded Tiers"],
  },
];

export function SubjectsSection() {
  return (
    <section className="relative overflow-hidden bg-surface py-12 md:py-16">
      {/* Background Lighting */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="blueprint absolute inset-0 opacity-25 [mask-image:radial-gradient(75%_65%_at_50%_50%,black,transparent)]" />
        <div className="absolute top-1/2 left-1/2 -z-10 h-[500px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand/10 blur-[140px]" />
      </div>

      <div className="mx-auto w-full max-w-[1340px] px-6 md:px-10">
        {/* Centered Section Header */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="flex justify-center">
            <Eyebrow>
              <span className="flex items-center gap-1.5">
                <BookOpen className="h-3.5 w-3.5 text-brand" /> Universal Subject Support
              </span>
            </Eyebrow>
          </div>

          <h2 className="font-display mt-5 text-3xl font-extrabold tracking-tight text-ink sm:text-5xl md:text-6xl leading-[1.1]">
            Tailored for Every Subject. <br />
            <span className="font-highlight bg-gradient-to-r from-brand via-sky-500 to-indigo-600 bg-clip-text text-transparent">
              From Primary K-12 to AP & University.
            </span>
          </h2>

          <p className="mt-4 text-base text-muted-foreground sm:text-lg">
            Custom AI prompts pre-trained on pedagogical standards for every discipline.
          </p>
        </div>

        {/* 5 Subject Cards Grid */}
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SUBJECTS.map((sub, index) => {
            const Icon = sub.icon;
            return (
              <motion.div
                key={sub.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative flex flex-col justify-between rounded-3xl border border-border/80 bg-card p-7 sm:p-8 shadow-lift transition-all duration-300 hover:border-brand/40 hover:-translate-y-1.5"
              >
                <div>
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-2xl border ${sub.color}`}
                  >
                    <Icon className="h-6 w-6" />
                  </div>

                  <h3 className="font-display mt-5 text-xl font-extrabold text-ink">{sub.title}</h3>

                  <p className="mt-2 text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    {sub.desc}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-1.5 border-t border-border/50 pt-4">
                  {sub.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-surface px-2.5 py-1 font-mono text-[10px] font-bold text-muted-foreground border border-border/60"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
