import { useRef } from "react";
import { motion, useInView } from "motion/react";

const EXPERIENCES = [
  {
    role: "Senior Full Stack Engineer",
    company: "TechNexus Inc.",
    period: "2022 - Present",
    description: "Lead developer for the core SaaS platform. Architected scalable microservices using Node.js and improved frontend rendering performance by 40% using Next.js and React Server Components.",
  },
  {
    role: "Software Engineer",
    company: "DevSolutions Ltd.",
    period: "2019 - 2022",
    description: "Developed and maintained multiple client-facing applications. Implemented comprehensive test coverage resulting in a 60% reduction in production bugs.",
  },
  {
    role: "Frontend Developer",
    company: "Creative Digital",
    period: "2017 - 2019",
    description: "Built responsive, accessible user interfaces for e-commerce clients. Specialized in complex CSS animations and state management.",
  }
];

export default function Experience() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" ref={ref} className="py-24 bg-zinc-950 relative border-t border-zinc-900">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={inView ? { opacity: 1, y: 0 } : {}}
           transition={{ duration: 0.5 }}
           className="mb-16"
        >
          <h2 className="text-3xl font-bold tracking-tight text-white mb-2 sm:text-4xl">Work Experience</h2>
          <div className="w-12 h-1 bg-brand-500 rounded-full"></div>
        </motion.div>

        <div className="relative border-l border-zinc-800 ml-3 md:ml-0">
          {EXPERIENCES.map((exp, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + idx * 0.1 }}
              className="mb-12 ml-8 md:ml-12 relative"
            >
              {/* Timeline dot */}
              <div className="absolute -left-[41px] md:-left-[57px] top-1.5 w-4 h-4 rounded-full bg-zinc-950 border-2 border-brand-500 shadow-[0_0_10px_rgba(99,102,241,0.5)]"></div>
              
              <div className="flex flex-col md:flex-row md:items-baseline gap-2 md:gap-4 mb-2">
                <h3 className="text-xl font-bold text-zinc-100">{exp.role}</h3>
                <span className="text-brand-400 font-medium">{exp.company}</span>
                <span className="text-xs font-mono text-zinc-500 md:ml-auto bg-zinc-900 px-2 py-1 rounded">{exp.period}</span>
              </div>
              
              <p className="text-zinc-400 leading-relaxed font-light">
                {exp.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
