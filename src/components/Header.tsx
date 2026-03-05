import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";

const LINKS = ["About", "Experience", "Skills", "Projects", "Contact"];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 border-b ${
        scrolled 
          ? "bg-zinc-950/80 backdrop-blur-md border-white/5 py-4 shadow-xl" 
          : "bg-transparent border-transparent py-6"
      }`}
    >
      <div className="max-w-5xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <motion.a 
          href="/" 
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="font-bold text-xl tracking-tighter text-zinc-100"
        >
          med<span className="text-brand-500">.</span>dev
        </motion.a>

        {/* Desktop Links */}
        <motion.nav 
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="hidden md:flex items-center gap-8"
        >
          {LINKS.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="text-sm font-medium text-zinc-400 hover:text-zinc-100 transition-colors"
            >
              {link}
            </a>
          ))}
        </motion.nav>

        {/* CTA & Mobile Toggle */}
        <motion.div 
          initial={{ opacity: 0, x: 12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex items-center gap-4"
        >
          <a
            href="mailto:hello@example.com"
            className="hidden md:inline-flex items-center justify-center text-sm font-medium px-4 py-2 rounded-lg bg-zinc-100 text-zinc-900 hover:bg-zinc-200 transition-colors"
          >
            Hire me
          </a>

          <button
            onClick={() => setOpen(!open)}
            className="md:hidden flex flex-col justify-center items-center w-10 h-10 rounded-lg bg-zinc-900/50 border border-zinc-800 text-zinc-400 focus:outline-none"
            aria-label="Toggle menu"
          >
            {[0, 1, 2].map((i) => (
              <motion.span
                key={i}
                animate={
                  open
                    ? i === 0 ? { rotate: 45, y: 6 } : i === 1 ? { opacity: 0 } : { rotate: -45, y: -6 }
                    : { rotate: 0, y: 0, opacity: 1 }
                }
                transition={{ duration: 0.2 }}
                className="block w-5 h-[2px] bg-current rounded-full origin-center pb-[2px] mb-[4px] last:mb-0"
              />
            ))}
          </button>
        </motion.div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {open && (
           <motion.div
             initial={{ opacity: 0, y: -10 }}
             animate={{ opacity: 1, y: 0 }}
             exit={{ opacity: 0, y: -10 }}
             transition={{ duration: 0.2, ease: [0.4, 0, 0.2, 1] }}
             className="absolute top-full left-0 right-0 bg-zinc-950/95 backdrop-blur-lg border-b border-zinc-900 shadow-2xl md:hidden"
           >
             <nav className="flex flex-col p-4 max-w-5xl mx-auto">
               {LINKS.map((link) => (
                 <a
                   key={link}
                   href={`#${link.toLowerCase()}`}
                   onClick={() => setOpen(false)}
                   className="py-4 px-6 text-zinc-300 hover:text-white hover:bg-zinc-900 rounded-lg transition-colors border-b border-zinc-900/50 last:border-0"
                 >
                   {link}
                 </a>
               ))}
               <a
                 href="mailto:hello@example.com"
                 onClick={() => setOpen(false)}
                 className="mt-6 flex justify-center py-4 rounded-lg bg-zinc-100 text-zinc-900 font-bold"
               >
                 Hire me
               </a>
             </nav>
           </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}