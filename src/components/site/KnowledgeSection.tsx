import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";
import { Eyebrow } from "./Reveal";
import {
  Layers,
  BookOpen,
  HelpCircle,
  Award,
  Share2,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  Clock,
  FileText,
} from "lucide-react";

const UNIT_TABS = [
  {
    id: "lessons",
    title: "Daily Lesson Plans",
    subtitle: "45-Minute Structured Sessions",
    icon: BookOpen,
    badge: "NGSS MS-LS1-6 Aligned",
    accent: "text-brand border-brand/30 bg-brand/10",
    image: "/section3-output.png",
    items: [
      {
        time: "00:00 - 10:00",
        phase: "Warm-Up & Hook",
        desc: "Interactive question on photosynthesis in real-life ecosystems.",
      },
      {
        time: "10:00 - 30:00",
        phase: "Guided Lab Activity",
        desc: "Hands-on leaf respiration experiment with student work tracking.",
      },
      {
        time: "30:00 - 40:00",
        phase: "Group Differentiation",
        desc: "Tiered learning activities for advanced vs developing students.",
      },
      {
        time: "40:00 - 45:00",
        phase: "Exit Ticket Assessment",
        desc: "Quick 2-question understanding check before class ends.",
      },
    ],
  },
  {
    id: "quizzes",
    title: "Differentiated Quizzes",
    subtitle: "Bloom's Taxonomy Assessment Pack",
    icon: HelpCircle,
    badge: "Recall • Apply • Analyze",
    accent: "text-indigo-500 border-indigo-500/30 bg-indigo-500/10",
    image: "/section3-input.png",
    items: [
      {
        time: "Section A",
        phase: "6x Multiple Choice",
        desc: "Tests core vocabulary recall and fundamental chemical formulas.",
      },
      {
        time: "Section B",
        phase: "4x Short Answer",
        desc: "Requires students to apply cellular energy concepts to real scenarios.",
      },
      {
        time: "Section C",
        phase: "2x Extended Response",
        desc: "Synthesize data graphs and write thesis-backed conclusions.",
      },
      {
        time: "Key Pack",
        phase: "Full Answer Keys",
        desc: "Includes step-by-step scoring criteria and explanation notes.",
      },
    ],
  },
  {
    id: "rubrics",
    title: "4-Level Grading Rubrics",
    subtitle: "Transparent Matrix for Every Assignment",
    icon: Award,
    badge: "Exemplary to Beginning",
    accent: "text-emerald-500 border-emerald-500/30 bg-emerald-500/10",
    image: "/teacher-after.png",
    items: [
      {
        time: "Level 4 (4pt)",
        phase: "Exemplary",
        desc: "Demonstrates deep conceptual mastery with zero scientific errors.",
      },
      {
        time: "Level 3 (3pt)",
        phase: "Proficient",
        desc: "Meets all core curriculum standards with clear evidence support.",
      },
      {
        time: "Level 2 (2pt)",
        phase: "Developing",
        desc: "Partial understanding shown; minor gaps in evidence or vocabulary.",
      },
      {
        time: "Level 1 (1pt)",
        phase: "Beginning",
        desc: "Requires instructor scaffolding and guided practice retake.",
      },
    ],
  },
  {
    id: "lms",
    title: "LMS & Printable Packs",
    subtitle: "Sync to Canvas, Google & PDF",
    icon: Share2,
    badge: "1-Click Canvas Export",
    accent: "text-purple-500 border-purple-500/30 bg-purple-500/10",
    image: "/teacher-before.png",
    items: [
      {
        time: "Canvas LMS",
        phase: "Direct Module Sync",
        desc: "Pushes assignments directly into your Canvas course modules.",
      },
      {
        time: "Google Class",
        phase: "Stream Post & Docs",
        desc: "Creates Google Docs worksheets in your class drive automatically.",
      },
      {
        time: "Print PDF",
        phase: "Clean Student Handouts",
        desc: "Generates high-contrast, print-ready PDF worksheets.",
      },
      {
        time: "LTI 1.3",
        phase: "Gradebook Integration",
        desc: "Passes student scores back to your SIS or gradebook.",
      },
    ],
  },
];

export function KnowledgeSection() {
  const [activeTab, setActiveTab] = useState(UNIT_TABS[0]);

  return (
    <section className="relative overflow-hidden bg-surface py-12 md:py-16">
      {/* Ambient Blueprint Lighting */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="blueprint absolute inset-0 opacity-30 [mask-image:radial-gradient(75%_65%_at_50%_50%,black,transparent)]" />
        <div className="absolute top-1/2 left-1/2 -z-10 h-[550px] w-[850px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand/10 blur-[150px]" />
      </div>

      <div className="mx-auto w-full max-w-[1340px] px-6 md:px-10">
        {/* Centered Section Header */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="flex justify-center">
            <Eyebrow>
              <span className="flex items-center gap-1.5">
                <Layers className="h-3.5 w-3.5 text-brand" /> The Complete Unit Studio
              </span>
            </Eyebrow>
          </div>

          <h2 className="font-display mt-5 text-3xl font-extrabold tracking-tight text-ink sm:text-5xl md:text-6xl leading-[1.1]">
            Build Whole 4-Week Units. <br />
            <span className="bg-gradient-to-r from-brand via-sky-500 to-indigo-600 bg-clip-text text-transparent">
              In Less Than 60 Seconds.
            </span>
          </h2>

          <p className="mt-4 text-base text-muted-foreground sm:text-lg">
            CourseSmith generates complete, standards-aligned curriculum packs. Explore the 4 core
            unit components below.
          </p>

          {/* Interactive Unit Component Tabs */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
            {UNIT_TABS.map((tab) => {
              const Icon = tab.icon;
              const isSelected = activeTab.id === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab)}
                  className={`flex items-center gap-2 rounded-2xl px-5 py-2.5 text-xs font-bold transition-all duration-300 ${
                    isSelected
                      ? "bg-brand text-white shadow-glow"
                      : "bg-card text-muted-foreground hover:text-ink hover:bg-accent border border-border/60"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{tab.title}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Live Interactive Unit Studio Stage */}
        <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12 items-center">
          {/* Left Column: Interactive Component Breakdown */}
          <div className="lg:col-span-7 space-y-3">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.35 }}
                className="rounded-3xl border border-brand/30 bg-card p-6 sm:p-8 shadow-lift backdrop-blur-xl space-y-6"
              >
                <div className="flex items-center justify-between border-b border-border/60 pb-5">
                  <div className="flex items-center gap-3">
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-2xl border ${activeTab.accent}`}
                    >
                      <activeTab.icon className="h-5.5 w-5.5" />
                    </div>
                    <div>
                      <h3 className="font-display text-xl font-bold text-ink">{activeTab.title}</h3>
                      <p className="text-xs text-muted-foreground">{activeTab.subtitle}</p>
                    </div>
                  </div>

                  <span className="rounded-full bg-emerald-500/10 px-3 py-1 font-mono text-xs font-bold text-emerald-500 border border-emerald-500/20">
                    ✓ {activeTab.badge}
                  </span>
                </div>

                {/* Structured Items List */}
                <div className="space-y-3">
                  {activeTab.items.map((item, idx) => (
                    <div
                      key={idx}
                      className="rounded-2xl border border-border/60 bg-surface/80 p-4 transition-all hover:border-brand/40"
                    >
                      <div className="flex items-center justify-between text-xs font-bold text-ink">
                        <span className="flex items-center gap-2">
                          <CheckCircle2 className="h-4 w-4 text-brand" /> {item.phase}
                        </span>
                        <span className="font-mono text-[11px] text-muted-foreground">
                          {item.time}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-muted-foreground pl-6">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right Column: Visual Product Preview */}
          <div className="lg:col-span-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab.id}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35 }}
                className="relative overflow-hidden rounded-3xl border border-border/80 bg-card p-4 shadow-lift"
              >
                <div className="relative overflow-hidden rounded-2xl border border-border/60">
                  <img
                    src={activeTab.image}
                    alt={activeTab.title}
                    className="h-[320px] sm:h-[400px] w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-card/20 to-transparent" />

                  <div className="absolute bottom-4 left-4 right-4 rounded-2xl border border-border/70 bg-card/95 p-4 shadow-soft backdrop-blur-md">
                    <div className="flex items-center justify-between text-xs font-bold text-ink">
                      <span>Ready to Export</span>
                      <span className="text-brand">Auto-Formatted</span>
                    </div>
                    <p className="mt-1 text-xs text-muted-foreground">
                      Click below to sync directly into your school LMS or print student handouts.
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
