import { motion } from "motion/react";
import { useState } from "react";
import { Check, ShieldCheck, Zap, ArrowRight, Sparkles } from "lucide-react";
import { Eyebrow } from "./Reveal";

const PLANS = [
  {
    n: "Starter Teacher",
    m: 0,
    y: 0,
    d: "For individual teachers testing the water.",
    f: [
      "5 lesson units / month",
      "Basic quiz generator",
      "Standard PDF export",
      "Community support",
    ],
    cta: "Start Free",
    featured: false,
  },
  {
    n: "Pro Educator",
    m: 19,
    y: 15,
    d: "The complete teaching operating system.",
    f: [
      "Unlimited lesson plans & quizzes",
      "4-level grading rubrics",
      "NGSS & Common Core auto-alignment",
      "1-Click Canvas & Google Classroom sync",
      "Export to PDF, Word & Slides",
    ],
    cta: "Start 14-Day Free Trial",
    featured: true,
  },
  {
    n: "School & District",
    m: 49,
    y: 39,
    d: "Departments & schools planning together.",
    f: [
      "Everything in Pro Educator",
      "Shared department curriculum graph",
      "FERPA & COPPA compliance contract",
      "Single Sign-On (SSO & Google Workspace)",
      "Dedicated onboarding manager",
    ],
    cta: "Contact School Sales",
    featured: false,
  },
];

export function PricingSection() {
  const [yearly, setYearly] = useState(true);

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
                <Zap className="h-3.5 w-3.5 text-brand" /> Simple Pricing
              </span>
            </Eyebrow>
          </div>

          <h2 className="font-display mt-5 text-3xl font-extrabold tracking-tight text-ink sm:text-5xl md:text-6xl leading-[1.1]">
            Priced Like a Tool. <br />
            <span className="font-highlight bg-gradient-to-r from-brand via-sky-500 to-indigo-600 bg-clip-text text-transparent">
              Valued Like a Full-Time Assistant.
            </span>
          </h2>

          <p className="mt-4 text-base text-muted-foreground sm:text-lg">
            Reclaim 8+ hours every week. Try 14 days free with zero credit card required.
          </p>

          {/* Monthly / Annual Toggle Switch */}
          <div className="mx-auto mt-8 inline-flex items-center gap-2 rounded-full border border-border bg-card p-1.5 shadow-lift backdrop-blur-md">
            <button
              onClick={() => setYearly(false)}
              className={`rounded-full px-5 py-2 text-xs font-bold transition-all ${
                !yearly ? "bg-brand text-white shadow-soft" : "text-muted-foreground hover:text-ink"
              }`}
            >
              Monthly Billing
            </button>
            <button
              onClick={() => setYearly(true)}
              className={`flex items-center gap-1.5 rounded-full px-5 py-2 text-xs font-bold transition-all ${
                yearly ? "bg-brand text-white shadow-glow" : "text-muted-foreground hover:text-ink"
              }`}
            >
              <span>Annual Billing</span>
              <span className="rounded-full bg-emerald-500/20 px-2 py-0.5 font-mono text-[10px] text-emerald-400">
                Save 20%
              </span>
            </button>
          </div>
        </div>

        {/* 3 Pricing Cards Grid */}
        <div className="mt-7 grid grid-cols-1 gap-8 md:grid-cols-3 items-stretch">
          {PLANS.map((plan, index) => {
            const price = yearly ? plan.y : plan.m;
            return (
              <motion.div
                key={plan.n}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className={`relative flex flex-col justify-between rounded-3xl border bg-card p-7 sm:p-8 shadow-lift transition-all duration-300 ${
                  plan.featured
                    ? "border-brand shadow-glow scale-[1.03] z-10"
                    : "border-border/80 hover:border-brand/40 hover:-translate-y-1"
                }`}
              >
                {plan.featured && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-brand px-4 py-1 font-mono text-[11px] font-bold text-white shadow-soft flex items-center gap-1">
                    <Sparkles className="h-3 w-3" /> Most Popular for Teachers
                  </div>
                )}

                <div>
                  <h3 className="font-display text-xl font-extrabold text-ink">{plan.n}</h3>
                  <p className="mt-1 text-xs text-muted-foreground leading-relaxed">{plan.d}</p>

                  <div className="mt-6 flex items-baseline gap-1">
                    <span className="font-display text-4xl font-extrabold text-ink">${price}</span>
                    <span className="text-xs font-semibold text-muted-foreground">
                      / month {yearly && price > 0 ? "(billed annually)" : ""}
                    </span>
                  </div>

                  <ul className="mt-6 space-y-3 border-t border-border/50 pt-6">
                    {plan.f.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-center gap-2.5 text-xs text-ink font-medium"
                      >
                        <Check className="h-4 w-4 shrink-0 text-emerald-500" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  className={`mt-8 w-full rounded-2xl py-3 text-xs font-bold transition-all shadow-soft flex items-center justify-center gap-2 ${
                    plan.featured
                      ? "bg-brand text-white hover:opacity-90 shadow-glow"
                      : "bg-surface text-ink hover:bg-accent border border-border/80"
                  }`}
                >
                  <span>{plan.cta}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </motion.div>
            );
          })}
        </div>

        {/* FERPA Guarantee Footer */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-6 rounded-2xl border border-border/60 bg-card/60 px-6 py-4 text-xs font-semibold text-muted-foreground shadow-soft backdrop-blur-md">
          <span className="flex items-center gap-2 text-ink">
            <ShieldCheck className="h-4.5 w-4.5 text-brand" /> 100% FERPA & COPPA Compliant
          </span>
          <span className="flex items-center gap-2 text-ink">
            <ShieldCheck className="h-4.5 w-4.5 text-emerald-500" /> No Credit Card Required to
            Start
          </span>
          <span className="flex items-center gap-2 text-ink">
            <ShieldCheck className="h-4.5 w-4.5 text-indigo-500" /> Cancel Anytime in 1-Click
          </span>
        </div>
      </div>
    </section>
  );
}
