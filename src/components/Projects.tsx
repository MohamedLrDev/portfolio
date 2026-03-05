import { useRef } from "react";
import { motion, useInView } from "motion/react";

const PROJECTS = [
  {
    title: "Quantum Nexus Core",
    description: "A high-performance distributed caching layer built on top of Redis. Engineered to reduce database load by 80% for read-heavy operations across microservices.",
    tech: ["Node.js", "TypeScript", "Redis", "Docker"],
    link: "#",
    github: "#"
  },
  {
    title: "CipherFlow Analytics",
    description: "Real-time data visualization dashboard for tracking secure encrypted transactions. Features web-socket connections and sub-second latency rendering.",
    tech: ["React", "Next.js", "Tailwind CSS", "WebSockets"],
    link: "#",
    github: "#"
  },
  {
    title: "Aura Component System",
    description: "An open-source, fully accessible headless UI library designed for enterprise applications. Includes 40+ components with robust test coverage.",
    tech: ["React", "TypeScript", "Jest", "Storybook"],
    link: "#",
    github: "#"
  }
];

export default function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="projects" ref={ref} className="py-24 bg-zinc-950 relative border-t border-zinc-900">
      <div className="max-w-5xl mx-auto px-6">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={inView ? { opacity: 1, y: 0 } : {}}
           transition={{ duration: 0.5 }}
           className="mb-12"
        >
          <h2 className="text-3xl font-bold tracking-tight text-white mb-2 sm:text-4xl">Featured Deployments</h2>
          <div className="w-12 h-1 bg-brand-500 rounded-full mb-6"></div>
          <p className="text-zinc-400 max-w-2xl text-lg font-light">
            A selection of recent engineering work, scalable systems, and open-source contributions.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS.map((project, idx) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + idx * 0.1 }}
              className="group flex flex-col bg-zinc-900/40 border border-zinc-800 rounded-2xl p-6 hover:bg-zinc-900 hover:border-brand-500/40 transition-all duration-300"
            >
              <div className="mb-4 flex justify-between items-start">
                <div className="w-10 h-10 rounded-lg bg-zinc-800 flex items-center justify-center text-brand-400 group-hover:bg-brand-500/10 transition-colors">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
                  </svg>
                </div>
                <div className="flex gap-3">
                  <a href={project.github} className="text-zinc-500 hover:text-white transition-colors" aria-label="GitHub Repository">
                    {/* GitHub Icon */}
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
                  </a>
                  <a href={project.link} className="text-zinc-500 hover:text-white transition-colors" aria-label="Live Demo">
                    {/* External Link Icon */}
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
                  </a>
                </div>
              </div>
              <h3 className="text-xl font-bold text-zinc-100 mb-3 group-hover:text-brand-400 transition-colors">{project.title}</h3>
              <p className="text-zinc-400 text-sm leading-relaxed mb-8 flex-grow">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2 mt-auto">
                {project.tech.map((t) => (
                  <span key={t} className="text-[11px] font-mono text-zinc-500 bg-zinc-950 px-2 py-1 rounded">
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={inView ? { opacity: 1, y: 0 } : {}}
           transition={{ duration: 0.5, delay: 0.5 }}
           className="mt-16 flex justify-center"
        >
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 border border-zinc-800 bg-zinc-900/50 text-zinc-300 text-sm font-medium px-8 py-3.5 rounded-lg no-underline hover:bg-zinc-800 hover:text-white transition-colors backdrop-blur-md"
          >
            <span>View All Projects on GitHub</span>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="transition-transform group-hover:translate-x-1"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
