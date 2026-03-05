import { useRef } from "react";
import { motion, useInView } from "motion/react";

const SKILL_CATEGORIES = [
  {
    title: "Frontend Engineering",
    skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Vue.js", "Redux"],
  },
  {
    title: "Backend & Systems",
    skills: ["Node.js", "Express", "PostgreSQL", "MongoDB", "Redis", "GraphQL", "REST APIs"],
  },
  {
    title: "DevOps & Tools",
    skills: ["Docker", "Git", "GitHub Actions", "AWS", "Vercel", "Linux", "Nginx"],
  },
];

export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" ref={ref} className="py-24 bg-zinc-950 relative border-t border-zinc-900">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={inView ? { opacity: 1, y: 0 } : {}}
           transition={{ duration: 0.5 }}
           className="mb-12"
        >
          <h2 className="text-3xl font-bold tracking-tight text-white mb-2 sm:text-4xl">Technical Arsenal</h2>
          <div className="w-12 h-1 bg-brand-500 rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {SKILL_CATEGORIES.map((category, idx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + idx * 0.1 }}
              className="bg-zinc-900/30 border border-zinc-800/50 rounded-2xl p-6 hover:bg-zinc-900/50 hover:border-zinc-700 transition-colors"
            >
              <h3 className="text-lg font-semibold text-zinc-100 mb-6 flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-brand-500 shadow-[0_0_8px_rgba(99,102,241,0.8)]"></span>
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="text-xs font-mono text-zinc-400 bg-zinc-950 border border-zinc-800 px-3 py-1.5 rounded-lg hover:text-white hover:border-zinc-600 transition-colors cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
