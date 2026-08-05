import { motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Eyebrow } from "./Reveal";
import { Users, Star, Quote, Award, ShieldCheck, GraduationCap, Clock } from "lucide-react";

const METRICS = [
  { v: 1240000, s: "+", l: "Lessons Generated", icon: GraduationCap, color: "text-brand" },
  { v: 50000, s: "+", l: "Active Educators", icon: Users, color: "text-indigo-500" },
  { v: 2100, s: "+", l: "Schools & Districts", icon: Award, color: "text-emerald-500" },
  { v: 8.5, s: "h/wk", l: "Avg. Time Saved", icon: Clock, color: "text-purple-500", isFloat: true },
];

const REVIEWS = [
  {
    q: "I uploaded one textbook chapter and had a full week of differentiated teaching materials before my morning coffee was cold. It's transformed how I prep.",
    n: "Priya Raghavan",
    r: "Head of Science, International School",
    avatar: "PR",
    rating: 5,
  },
  {
    q: "CourseSmith doesn't just generate text. It understands prerequisite sequencing. It saved our science department over 15 hours every single week.",
    n: "Daniel Okafor",
    r: "Curriculum Lead, STEM Academy",
    avatar: "DO",
    rating: 5,
  },
  {
    q: "Our entire teaching staff now collaborates seamlessly. It aligns standards to NGSS and Common Core automatically without any extra formatting.",
    n: "Marta Lindqvist",
    r: "Deputy Principal, K-12 District",
    avatar: "ML",
    rating: 5,
  },
];

const DISTRICT_LOGOS = [
  "Cambridge International",
  "IB World Schools",
  "AP College Board",
  "National K-12 Alliance",
  "Global STEM Network",
];

function Counter({
  to,
  suffix,
  isFloat,
  delay = 0,
}: {
  to: number;
  suffix: string;
  isFloat?: boolean;
  delay?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15% 0px" });
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView) return;

    // Respect reduced-motion: land on the final value immediately.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setN(to);
      return;
    }

    let raf = 0;
    let startTs = 0;
    const DURATION = 1800;
    const tick = (t: number) => {
      if (!startTs) startTs = t;
      const elapsed = t - startTs - delay;
      if (elapsed < 0) {
        raf = requestAnimationFrame(tick);
        return;
      }
      const p = Math.min(elapsed / DURATION, 1);
      // easeOutExpo: fast take-off, long graceful settle
      const eased = p === 1 ? 1 : 1 - Math.pow(2, -10 * p);
      setN(to * eased);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to, delay]);

  const fmt = isFloat
    ? n.toFixed(1)
    : n >= 1000000
      ? `${(n / 1000000).toFixed(1)}M`
      : n >= 1000
        ? `${Math.round(n / 1000)}k`
        : Math.round(n).toString();

  return (
    <span ref={ref}>
      {fmt}
      {suffix}
    </span>
  );
}

export function ResultsSection() {
  return (
    <section id="results" className="relative overflow-hidden bg-surface py-12 md:py-16">
      {/* Background Lighting */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="blueprint absolute inset-0 opacity-25 [mask-image:radial-gradient(75%_65%_at_50%_50%,black,transparent)]" />
        <div className="absolute top-1/2 left-1/2 -z-10 h-[500px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand/10 blur-[140px]" />
      </div>

      <div className="mx-auto w-full max-w-[1340px] px-6 md:px-10">
        {/* Centered Section Header */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="flex justify-center">
            <Eyebrow>Trusted Worldwide</Eyebrow>
          </div>

          <h2 className="font-display mt-5 text-3xl font-extrabold tracking-tight text-ink sm:text-5xl md:text-6xl leading-[1.1]">
            Loved by 50,000+ Educators. <br />
            <span className="font-highlight bg-gradient-to-r from-brand via-sky-500 to-indigo-600 bg-clip-text text-transparent">
              Proven Results in Classrooms.
            </span>
          </h2>

          <p className="mt-4 text-base text-muted-foreground sm:text-lg">
            See how CourseSmith empowers teachers, department heads, and school districts across the
            globe.
          </p>
        </div>

        {/* 4 Counter Metrics Grid */}
        <div className="mt-7 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {METRICS.map((m, index) => {
            const Icon = m.icon;
            return (
              <motion.div
                key={m.l}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="rounded-3xl border border-border/80 bg-card p-6 shadow-lift text-center transition-all duration-300 hover:border-brand/40 hover:-translate-y-1"
              >
                <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-2xl bg-surface border border-border/60 mb-3">
                  <Icon className={`h-5 w-5 ${m.color}`} />
                </div>
                <div className="font-display text-3xl sm:text-4xl font-extrabold text-ink">
                  <Counter to={m.v} suffix={m.s} isFloat={m.isFloat ?? false} delay={index * 120} />
                </div>
                <p className="mt-1 text-xs font-semibold text-muted-foreground">{m.l}</p>
              </motion.div>
            );
          })}
        </div>

        {/* 3 Educator Review Cards */}
        <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-3">
          {REVIEWS.map((r, index) => (
            <motion.div
              key={r.n}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="group relative rounded-3xl border border-border/80 bg-card p-6 sm:p-7 shadow-lift transition-all duration-300 hover:border-brand/40 hover:-translate-y-1.5"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1 text-amber-400">
                  {Array.from({ length: r.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <Quote className="h-6 w-6 text-brand/20 group-hover:text-brand/40 transition-colors" />
              </div>

              <p className="mt-4 text-xs sm:text-sm text-muted-foreground leading-relaxed italic">
                "{r.q}"
              </p>

              <div className="mt-6 flex items-center gap-3 border-t border-border/50 pt-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand/10 font-bold text-brand text-xs">
                  {r.avatar}
                </div>
                <div>
                  <h4 className="font-display text-sm font-bold text-ink">{r.n}</h4>
                  <p className="text-[11px] text-muted-foreground">{r.r}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* District Badges Banner */}
        <div className="mt-7 rounded-2xl border border-border/60 bg-card/60 px-6 py-4 backdrop-blur-md">
          <p className="text-center text-[11px] font-bold text-muted-foreground uppercase tracking-wider mb-3">
            Adopted Across Leading Educational Authorities
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-xs font-bold text-ink">
            {DISTRICT_LOGOS.map((name) => (
              <span key={name} className="flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-brand" /> {name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
