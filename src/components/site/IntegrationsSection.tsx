import { motion } from "motion/react";
import { Eyebrow } from "./Reveal";
import {
  Share2,
  GraduationCap,
  Monitor,
  FileSpreadsheet,
  Presentation,
  FileText,
  CheckCircle2,
} from "lucide-react";

const INTEGRATIONS = [
  {
    name: "Canvas LMS",
    desc: "1-Click push for assignments, modules, and auto-graded quiz question banks directly into Canvas.",
    icon: GraduationCap,
    tag: "Native API Direct Sync",
  },
  {
    name: "Google Classroom",
    desc: "Seamlessly publish unit announcements, classwork tasks, and Rubric attachments into Google Classroom.",
    icon: Monitor,
    tag: "Google Workspace Integration",
  },
  {
    name: "Schoology",
    desc: "Sync curriculum graphs and learning objectives directly into district Schoology courses.",
    icon: FileSpreadsheet,
    tag: "District LMS Sync",
  },
  {
    name: "Google Slides & PowerPoint",
    desc: "Turn generated lesson plans into beautifully formatted, presentation-ready classroom slides.",
    icon: Presentation,
    tag: "Auto-Designed Slide Decks",
  },
  {
    name: "Microsoft Word & PDF",
    desc: "Download clean, formatted student worksheets, teacher answer keys, and printable exam papers.",
    icon: FileText,
    tag: "Print-Ready Formats",
  },
  {
    name: "Microsoft Teams Education",
    desc: "Share curriculum frameworks and department planning documents directly into Teams channels.",
    icon: Share2,
    tag: "Department Collaboration",
  },
];

export function IntegrationsSection() {
  return (
    <section className="relative overflow-hidden bg-surface py-12 md:py-16 border-t border-border/50">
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
                <Share2 className="h-3.5 w-3.5 text-brand" /> LMS & Software Sync
              </span>
            </Eyebrow>
          </div>

          <h2 className="font-display mt-5 text-3xl font-extrabold tracking-tight text-ink sm:text-5xl md:text-6xl leading-[1.1]">
            Fits Seamlessly. <br />
            <span className="font-highlight bg-gradient-to-r from-brand via-sky-500 to-indigo-600 bg-clip-text text-transparent">
              Into Your Existing Classroom Tech.
            </span>
          </h2>

          <p className="mt-4 text-base text-muted-foreground sm:text-lg">
            CourseSmith exports directly to your favorite learning management systems and document
            formats in 1-click.
          </p>
        </div>

        {/* 6 Integration Cards Grid */}
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {INTEGRATIONS.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative flex flex-col justify-between rounded-3xl border border-border/80 bg-card p-6 sm:p-7 shadow-lift transition-all duration-300 hover:border-brand/40 hover:-translate-y-1"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand/10 border border-brand/20 text-brand">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="rounded-full bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] font-bold text-emerald-500 border border-emerald-500/20 flex items-center gap-1">
                      <CheckCircle2 className="h-3 w-3" /> Ready
                    </span>
                  </div>

                  <h3 className="font-display mt-5 text-lg font-extrabold text-ink">{item.name}</h3>

                  <p className="mt-2 text-xs text-muted-foreground leading-relaxed">{item.desc}</p>
                </div>

                <div className="mt-6 border-t border-border/50 pt-4">
                  <span className="font-mono text-[11px] font-bold text-brand">{item.tag}</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
