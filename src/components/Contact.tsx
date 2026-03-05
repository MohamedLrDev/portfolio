export default function Contact() {
  return (
    <section id="contact" className="py-24 relative border-t border-zinc-900 bg-zinc-950/50">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold tracking-tight text-zinc-100 sm:text-4xl mb-4">
          Let's Work Together
        </h2>
        <p className="text-zinc-400 mb-8 max-w-2xl mx-auto">
          Currently open for new opportunities. Whether you have a question or just want to say hi,
          I'll try my best to get back to you!
        </p>
        <a
          href="mailto:hello@example.com"
          className="inline-flex items-center justify-center rounded-lg bg-zinc-100 px-8 py-3 text-sm font-semibold text-zinc-900 transition-colors hover:bg-zinc-200"
        >
          Say Hello
        </a>
      </div>
    </section>
  );
}
