import { motion } from "motion/react";
import { Eyebrow, Reveal } from "./Reveal";
import {
  BookOpen,
  HelpCircle,
  FileText,
  ClipboardCheck,
  CalendarDays,
  Map,
  Layers,
  BarChart3,
  MessageSquare,
  GaugeCircle,
  Download,
  Users,
} from "lucide-react";

const CARDS = [
  {
    icon: BookOpen,
    t: "Lesson Builder",
    d: "Objectives, hook, activities, differentiation and exit ticket, all in one pass.",
    span: "md:col-span-3 md:row-span-2",
    tone: "navy",
  },
  {
    icon: HelpCircle,
    t: "Quiz Generator",
    d: "MCQ, short answer and extended response with answer keys.",
    span: "md:col-span-3",
  },
  {
    icon: FileText,
    t: "Assignment Builder",
    d: "Task briefs written in your school's voice.",
    span: "md:col-span-2",
  },
  {
    icon: ClipboardCheck,
    t: "Rubric Creator",
    d: "Criteria and descriptors that actually match the task.",
    span: "md:col-span-4",
  },
  {
    icon: CalendarDays,
    t: "Weekly Planner",
    d: "Sequenced across terms, holidays included.",
    span: "md:col-span-2",
    tone: "brand",
  },
  {
    icon: Map,
    t: "Curriculum Mapping",
    d: "Aligned to your board or standard.",
    span: "md:col-span-2",
  },
  { icon: Layers, t: "Bloom Taxonomy", d: "Cognitive balance, visualised.", span: "md:col-span-2" },
  {
    icon: BarChart3,
    t: "Analytics",
    d: "Where the class actually struggles.",
    span: "md:col-span-2",
  },
  {
    icon: MessageSquare,
    t: "AI Tutor",
    d: "Student-safe explanations, on your material.",
    span: "md:col-span-3",
  },
  {
    icon: GaugeCircle,
    t: "Assessment Generator",
    d: "Formative and summative, levelled.",
    span: "md:col-span-3",
  },
  { icon: Download, t: "Export", d: "Docs, Slides, PDF, LMS.", span: "md:col-span-2" },
  {
    icon: Users,
    t: "Classroom Insights",
    d: "Cohort trends across the year.",
    span: "md:col-span-4",
  },
];

/** Section 5: editorial bento of the full product surface. */
export function BentoSection() {
  return (
    <section id="features" className="relative py-14 md:py-20">
      <div className="mx-auto w-full max-w-[1400px] px-6 md:px-10">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-xl">
            <Eyebrow>The system</Eyebrow>
            <h2 className="text-section mt-6">Twelve tools. One continuous workflow.</h2>
          </div>
          <p className="max-w-sm text-[15px] text-muted-foreground">
            Nothing here is a separate app. Every surface reads from the same curriculum graph, so
            changing one lesson updates everything downstream.
          </p>
        </div>

        <div className="mt-7 grid gap-4 md:grid-cols-6 md:auto-rows-[168px]">
          {CARDS.map((c, i) => {
            const Icon = c.icon;
            const navy = c.tone === "navy";
            const brand = c.tone === "brand";
            return (
              <Reveal key={c.t} delay={(i % 4) * 0.06} className={c.span ?? ""}>
                <motion.article
                  whileHover={{ y: -6 }}
                  transition={{ type: "spring", stiffness: 260, damping: 20 }}
                  className={`group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border p-6 shadow-soft transition-shadow duration-300 hover:shadow-lift ${
                    navy
                      ? "border-primary bg-primary text-primary-foreground"
                      : brand
                        ? "border-brand bg-brand text-primary-foreground"
                        : "border-border bg-card"
                  }`}
                >
                  {navy && <div className="blueprint absolute inset-0 opacity-25" />}
                  <span
                    className={`relative grid h-10 w-10 place-items-center rounded-xl transition-transform duration-500 group-hover:scale-110 ${
                      navy || brand ? "bg-white/12" : "bg-accent text-brand"
                    }`}
                  >
                    <Icon className="h-4.5 w-4.5" />
                  </span>
                  <div className="relative mt-8">
                    <h3
                      className={`font-display text-lg font-semibold ${navy || brand ? "text-primary-foreground" : ""}`}
                    >
                      {c.t}
                    </h3>
                    <p
                      className={`mt-2 max-w-sm text-[14px] leading-relaxed ${
                        navy || brand ? "text-primary-foreground/70" : "text-muted-foreground"
                      }`}
                    >
                      {c.d}
                    </p>
                  </div>
                  <span className="pointer-events-none absolute -right-16 -bottom-16 h-40 w-40 rounded-full bg-brand/10 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />
                </motion.article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
