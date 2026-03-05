import { useRef } from "react";
import { motion, useInView } from "motion/react";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, delay, ease: "easeOut" as const },
});

const STATS = [
  { value: "5+", label: "Years Experience" },
  { value: "40+", label: "Projects Deployed" },
  { value: "100%", label: "Client Satisfaction" },
];

const TRAITS = ["Problem Solver", "Clean Code", "System Architecture", "Performance Optimized"];

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="about" ref={ref} className="py-24 bg-zinc-950 relative overflow-hidden border-t border-zinc-900">
      <div className="max-w-4xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
           {...fadeUp(0)}
           animate={inView ? fadeUp(0).animate : fadeUp(0).initial}
           className="mb-12"
        >
          <h2 className="text-3xl font-bold tracking-tight text-white mb-2 sm:text-4xl">About Me</h2>
          <div className="w-12 h-1 bg-brand-500 rounded-full"></div>
        </motion.div>

        {/* Content */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          {/* Left Text */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="md:col-span-7 space-y-6 text-zinc-400 text-lg leading-relaxed font-light"
          >
            <p>
              I am a software engineer focused on building clean, high-performance web applications.
              With a deep understanding of modern browser APIs, frontend frameworks, and scalable backend services,
              I connect the dots between design and robust system architecture.
            </p>
            <p>
              My approach prioritizes maintainability, developer experience (DX), and uncompromising end-user performance.
              I believe in writing code that not only solves today's problems but is resilient enough for tomorrow's scale.
            </p>

            <div className="flex flex-wrap gap-2 pt-4">
              {TRAITS.map((t) => (
                <span key={t} className="text-xs font-mono text-zinc-500 bg-zinc-900 border border-zinc-800 px-3 py-1.5 rounded-md cursor-default hover:text-brand-400 hover:border-brand-500/30 transition-colors">
                  {t}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Right Stats */}
          <motion.div
             initial={{ opacity: 0, x: 20 }}
             animate={inView ? { opacity: 1, x: 0 } : {}}
             transition={{ duration: 0.5, delay: 0.3 }}
             className="md:col-span-5 flex flex-col gap-4 justify-center"
          >
            {STATS.map(({ value, label }) => (
              <div key={label} className="flex flex-col bg-zinc-900/50 border border-zinc-800/50 rounded-xl p-6 text-center hover:bg-zinc-900 transition-colors">
                <span className="text-3xl font-bold text-white mb-1">{value}</span>
                <span className="text-xs font-mono text-zinc-500 uppercase tracking-wider">{label}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}