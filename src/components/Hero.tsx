import { motion, useMotionTemplate, useMotionValue } from "motion/react";
import type { MouseEvent } from "react";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, delay, ease: "easeOut" as const },
});

const TECH = ["React", "TypeScript", "Laravel", "Node.js", "Tailwind CSS", "Next.js", "Docker"];

export default function Hero() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove({ currentTarget, clientX, clientY }: MouseEvent) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  return (
    <section 
      onMouseMove={handleMouseMove}
      className="min-h-screen flex items-center justify-center bg-zinc-950 relative overflow-hidden pt-20 group"
    >
      {/* Interactive Background Glow */}
      <motion.div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              600px circle at ${mouseX}px ${mouseY}px,
              rgba(99, 102, 241, 0.15),
              transparent 80%
            )
          `,
        }}
      />

      {/* Subtle Background Elements */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] z-0"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-brand-500/10 blur-[100px] pointer-events-none rounded-full z-0" />
      {/* Content Container */}
      <motion.div
        initial={{ opacity: 0, y: 32, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, ease: [0.34, 1.56, 0.64, 1] }}
        className="relative z-10 max-w-4xl w-full px-6 text-center flex flex-col items-center"
      >
        {/* Status chip */}
        <motion.div {...fadeUp(0.15)} className="inline-flex items-center gap-2 bg-zinc-900/50 border border-brand-500/20 text-brand-400 text-xs font-mono px-4 py-1.5 rounded-full mb-8 backdrop-blur-md">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-500 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-500"></span>
          </span>
          System Online
        </motion.div>

        {/* Name & Title */}
        <motion.h1 {...fadeUp(0.25)} className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-6 leading-tight">
          Med Lrhali
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-zinc-400 to-zinc-600">
            Web Developer
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p {...fadeUp(0.35)} className="text-zinc-400 text-lg md:text-xl max-w-2xl mb-10 leading-relaxed font-light">
          Building robust, scalable digital infrastructure. Specialized in full-stack architecture, clean code, and performing elegant technical gymnastics to solve complex problems.
        </motion.p>

        {/* Buttons */}
        <motion.div {...fadeUp(0.45)} className="flex flex-col sm:flex-row gap-4 mb-12 w-full sm:w-auto">
          <motion.a
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            href="#projects"
            className="flex items-center justify-center gap-2 bg-zinc-100 text-zinc-900 text-sm font-semibold px-8 py-3.5 rounded-lg no-underline hover:bg-zinc-200 transition-colors shadow-lg shadow-zinc-100/10"
          >
            Explore Projects
          </motion.a>
          <motion.a
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            href="#contact"
            className="flex items-center justify-center gap-2 border border-zinc-800 bg-zinc-900/50 text-zinc-300 text-sm font-medium px-8 py-3.5 rounded-lg no-underline hover:bg-zinc-800 hover:text-white transition-colors backdrop-blur-md"
          >
            Terminal Access
          </motion.a>
        </motion.div>

        {/* Tags */}
        <motion.div {...fadeUp(0.55)} className="flex gap-2 justify-center flex-wrap max-w-xl">
          {TECH.map((t) => (
            <span key={t} className="text-xs font-mono text-zinc-500 bg-zinc-900/50 border border-zinc-800/50 px-3 py-1.5 rounded-md backdrop-blur-sm cursor-default hover:border-brand-500/30 hover:text-zinc-300 transition-colors">
              {t}
            </span>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
