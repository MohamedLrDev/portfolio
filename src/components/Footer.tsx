export default function Footer() {
  return (
    <footer className="py-8 border-t border-zinc-900 bg-zinc-950 text-center">
      <div className="max-w-4xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm text-zinc-500">
          © {new Date().getFullYear()} Med Lrhali. All rights reserved.
        </p>
        <div className="flex gap-4">
          <a href="https://github.com" target="_blank" rel="noreferrer" className="text-zinc-500 hover:text-zinc-300 transition-colors">
            GitHub
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="text-zinc-500 hover:text-zinc-300 transition-colors">
            LinkedIn
          </a>
          <a href="https://twitter.com" target="_blank" rel="noreferrer" className="text-zinc-500 hover:text-zinc-300 transition-colors">
            Twitter
          </a>
        </div>
      </div>
    </footer>
  );
}
