import { motion } from "motion/react";
import { useState } from "react";
import { Eyebrow } from "./Reveal";
import { Sparkles, Terminal, CheckCircle2, Play, BookOpen, HelpCircle, Award } from "lucide-react";

const DEMO_PRESETS = [
  {
    id: "bio",
    label: "Grade 8 Biology",
    prompt: "Create a 45-min lesson & 5-Q quiz on Photosynthesis (NGSS MS-LS1-6)",
    title: "Lesson Plan: Photosynthesis & Chloroplast Energy",
    standard: "NGSS MS-LS1-6 Aligned",
    plan: [
      "00-10m Hook: Leaf in beaker demo & solar energy question",
      "10-30m Guided Lab: Chloroplast modeling & ATP energy cycle",
      "30-40m Group Differentiation: Advanced vs developing tiers",
      "40-45m Exit Ticket: 3 concept check questions",
    ],
    quiz: "5-Question Quiz generated with full answer key",
    rubric: "4-Level Criteria Matrix (Exemplary to Beginning)",
  },
  {
    id: "algebra",
    label: "Grade 10 Algebra",
    prompt: "Generate a quadratics lesson & parabola graphing activity",
    title: "Lesson Plan: Quadratic Functions & Parabola Trajectories",
    standard: "CCSS.MATH.HSF-IF.C.7.A",
    plan: [
      "00-10m Hook: Projectile motion in basketball & rocket arcs",
      "10-30m Vertex Formula: Deriving h, k & axis of symmetry",
      "30-40m Graphing Practice: Plotting x-intercepts & roots",
      "40-45m Synthesis Quiz: 4 vertex calculation problems",
    ],
    quiz: "4-Question Vertex & Intercept Graphing Assessment",
    rubric: "Math Precision & Graphing Rubric Attached",
  },
  {
    id: "english",
    label: "Grade 9 Literature",
    prompt: "Create a Socratic seminar prompt & rubric for Mockingbird",
    title: "Lesson Plan: Symbolism in To Kill a Mockingbird",
    standard: "CCSS.ELA-LITERACY.RL.9-10.1",
    plan: [
      "00-10m Hook: Analyzing the mockingbird quote in Chapter 10",
      "10-30m Socratic Seminar: Discussion on Boo Radley & Tom Robinson",
      "30-40m Evidence Matrix: Student textual citation grid",
      "40-45m Reflection Prompt: 150-word synthesis exit writing",
    ],
    quiz: "Seminar Rubric & Discussion Scoring Key",
    rubric: "Socratic Participation & Evidence Use Matrix",
  },
];

export function LiveDemoSection() {
  const [activePreset, setActivePreset] = useState(DEMO_PRESETS[0]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [activeTab, setActiveTab] = useState<"plan" | "quiz" | "rubric">("plan");

  const handleSelectPreset = (preset: (typeof DEMO_PRESETS)[0]) => {
    setActivePreset(preset);
    setIsGenerating(true);
    setTimeout(() => setIsGenerating(false), 500);
  };

  return (
    <section className="relative overflow-hidden bg-surface py-12 md:py-16">
      {/* Background Decorator Lights */}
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
                <Sparkles className="h-3.5 w-3.5 text-brand" /> Test CourseSmith Live
              </span>
            </Eyebrow>
          </div>

          <h2 className="font-display mt-5 text-3xl font-extrabold tracking-tight text-ink sm:text-5xl md:text-6xl leading-[1.1]">
            Try It Live in 5 Seconds. <br />
            <span className="bg-gradient-to-r from-brand via-sky-500 to-indigo-600 bg-clip-text text-transparent">
              Watch AI Type Complete Lesson Units.
            </span>
          </h2>

          <p className="mt-4 text-base text-muted-foreground sm:text-lg">
            Click any prompt preset below to see how CourseSmith synthesizes lesson plans,
            assessments, and rubrics in real-time.
          </p>

          {/* Interactive Preset Buttons */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
            {DEMO_PRESETS.map((preset) => (
              <button
                key={preset.id}
                onClick={() => handleSelectPreset(preset)}
                className={`flex items-center gap-2 rounded-2xl px-5 py-2.5 text-xs font-bold transition-all duration-300 ${
                  activePreset.id === preset.id
                    ? "bg-brand text-white shadow-glow"
                    : "bg-card text-muted-foreground hover:text-ink hover:bg-accent border border-border/60"
                }`}
              >
                <Play className="h-3.5 w-3.5 fill-current" />
                <span>{preset.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Live Terminal & Asset Preview Window */}
        <div className="mt-6 rounded-3xl border border-brand/30 bg-card p-6 sm:p-8 shadow-lift backdrop-blur-xl max-w-4xl mx-auto">
          {/* Top Terminal Bar */}
          <div className="flex items-center justify-between border-b border-border/60 pb-4">
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-red-500/80" />
              <span className="h-3 w-3 rounded-full bg-amber-500/80" />
              <span className="h-3 w-3 rounded-full bg-emerald-500/80" />
              <span className="ml-2 font-mono text-xs font-semibold text-muted-foreground flex items-center gap-1.5">
                <Terminal className="h-3.5 w-3.5 text-brand" /> CourseSmith AI Engine
              </span>
            </div>
            <span className="rounded-full bg-emerald-500/10 px-3 py-1 font-mono text-[10px] font-bold text-emerald-500 border border-emerald-500/20">
              ✓ {activePreset.standard}
            </span>
          </div>

          {/* Prompt Bar */}
          <div className="mt-4 rounded-2xl bg-surface p-3 border border-border/60 font-mono text-xs text-ink flex items-center justify-between">
            <span className="text-brand flex items-center gap-2">
              <Sparkles className="h-3.5 w-3.5 shrink-0" />
              <span>Prompt: "{activePreset.prompt}"</span>
            </span>
            <span className="text-[10px] text-muted-foreground">Generated in 0.8s</span>
          </div>

          {/* Asset Output Tabs */}
          <div className="mt-6 flex items-center gap-2 border-b border-border/60 pb-3">
            <button
              onClick={() => setActiveTab("plan")}
              className={`flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition-all ${
                activeTab === "plan"
                  ? "bg-brand/10 text-brand border border-brand/30"
                  : "text-muted-foreground hover:text-ink"
              }`}
            >
              <BookOpen className="h-3.5 w-3.5" /> 45-Min Plan
            </button>

            <button
              onClick={() => setActiveTab("quiz")}
              className={`flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition-all ${
                activeTab === "quiz"
                  ? "bg-indigo-500/10 text-indigo-500 border border-indigo-500/30"
                  : "text-muted-foreground hover:text-ink"
              }`}
            >
              <HelpCircle className="h-3.5 w-3.5" /> Quiz Pack
            </button>

            <button
              onClick={() => setActiveTab("rubric")}
              className={`flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition-all ${
                activeTab === "rubric"
                  ? "bg-emerald-500/10 text-emerald-500 border border-emerald-500/30"
                  : "text-muted-foreground hover:text-ink"
              }`}
            >
              <Award className="h-3.5 w-3.5" /> Rubric
            </button>
          </div>

          {/* Output Content Container */}
          <div className="mt-4 min-h-[220px]">
            {isGenerating ? (
              <div className="flex flex-col items-center justify-center py-12 text-center text-xs font-semibold text-brand animate-pulse">
                <Sparkles className="h-6 w-6 mb-2" />
                <span>AI Generating Curriculum Assets...</span>
              </div>
            ) : activeTab === "plan" ? (
              <div className="space-y-2.5">
                <h4 className="font-display text-base font-extrabold text-ink">
                  {activePreset.title}
                </h4>
                {activePreset.plan.map((item, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-2 rounded-xl bg-surface/80 p-3 text-xs text-muted-foreground border border-border/50"
                  >
                    <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                    <span className="font-medium text-ink">{item}</span>
                  </div>
                ))}
              </div>
            ) : activeTab === "quiz" ? (
              <div className="rounded-2xl bg-surface/80 p-5 border border-border/50 text-xs space-y-3">
                <h4 className="font-display text-base font-extrabold text-ink">
                  Generated Quiz & Answer Key
                </h4>
                <p className="text-muted-foreground">{activePreset.quiz}</p>
                <div className="rounded-xl bg-card p-3 border border-border/60 text-emerald-500 font-semibold flex items-center justify-between">
                  <span>✓ 100% Auto-Graded Key Included</span>
                  <span className="font-mono text-[10px]">Questions: your choice</span>
                </div>
              </div>
            ) : (
              <div className="rounded-2xl bg-surface/80 p-5 border border-border/50 text-xs space-y-3">
                <h4 className="font-display text-base font-extrabold text-ink">
                  4-Level Rubric Criteria Matrix
                </h4>
                <p className="text-muted-foreground">{activePreset.rubric}</p>
                <div className="grid grid-cols-4 gap-2 text-center font-bold text-[11px]">
                  <div className="rounded-lg bg-emerald-500/10 p-2 text-emerald-500 border border-emerald-500/20">
                    Exemplary (4)
                  </div>
                  <div className="rounded-lg bg-brand/10 p-2 text-brand border border-brand/20">
                    Proficient (3)
                  </div>
                  <div className="rounded-lg bg-amber-500/10 p-2 text-amber-500 border border-amber-500/20">
                    Developing (2)
                  </div>
                  <div className="rounded-lg bg-red-500/10 p-2 text-red-500 border border-red-500/20">
                    Beginning (1)
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
