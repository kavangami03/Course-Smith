import { motion, AnimatePresence } from "motion/react";
import { useEffect, useState } from "react";

const HUB = { x: 50, y: 18 };

const NODES = [HUB, { x: 22, y: 40 }, { x: 78, y: 40 }, { x: 34, y: 70 }, { x: 66, y: 70 }];

/**
 * Section 0: Preloader: a book opens, pages turn into knowledge nodes,
 * the nodes connect, then the wordmark resolves and fades into the hero.
 */
export function Preloader({ onDone }: { onDone: () => void }) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => {
      setVisible(false);
      onDone();
    }, 2600);
    return () => clearTimeout(t);
  }, [onDone]);

  useEffect(() => {
    document.body.style.overflow = visible ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background"
          exit={{ opacity: 0, filter: "blur(10px)" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="relative h-40 w-40">
            <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full">
              {/* connecting lines */}
              {NODES.slice(1).map((n, i) => (
                <motion.line
                  key={i}
                  x1={HUB.x}
                  y1={HUB.y}
                  x2={n.x}
                  y2={n.y}
                  stroke="currentColor"
                  className="text-brand/40"
                  strokeWidth="0.5"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.7, delay: 1.1 + i * 0.1 }}
                />
              ))}
              {NODES.map((n, i) => (
                <motion.circle
                  key={i}
                  cx={n.x}
                  cy={n.y}
                  r={i === 0 ? 3 : 2}
                  className="fill-brand"
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.5, delay: 1 + i * 0.11, ease: "backOut" }}
                  style={{ transformOrigin: `${n.x}px ${n.y}px` }}
                />
              ))}

              {/* opening book */}
              <motion.path
                d="M50 82 C40 72 26 70 14 72 L14 60 C26 58 40 60 50 70 Z"
                className="fill-primary"
                initial={{ rotateY: 70, opacity: 0 }}
                animate={{ rotateY: 0, opacity: [0, 1, 1, 0.15] }}
                transition={{ duration: 1.9, times: [0, 0.2, 0.7, 1] }}
                style={{ transformOrigin: "50px 76px" }}
              />
              <motion.path
                d="M50 82 C60 72 74 70 86 72 L86 60 C74 58 60 60 50 70 Z"
                className="fill-brand"
                initial={{ rotateY: -70, opacity: 0 }}
                animate={{ rotateY: 0, opacity: [0, 1, 1, 0.15] }}
                transition={{ duration: 1.9, times: [0, 0.2, 0.7, 1] }}
                style={{ transformOrigin: "50px 76px" }}
              />
            </svg>
          </div>

          <motion.div
            className="mt-4 flex items-center justify-center"
            initial={{ opacity: 0, y: 8, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.8, delay: 1.5 }}
          >
            <img src="/logo.png" alt="CourseSmith" className="h-10 w-auto object-contain md:h-12" />
          </motion.div>
          <motion.p
            className="mt-3 text-[11px] font-semibold tracking-[0.28em] text-muted-foreground uppercase"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1.9 }}
          >
            by SuperMIA
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
