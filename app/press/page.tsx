export default function Press() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-16">
      <h1 className="text-3xl font-semibold">Press & Reviews</h1>
      <p className="mt-3 text-neutral-300">Kind words and features about Soulful Brush Studios.</p>
      <section className="mt-8 grid md:grid-cols-2 gap-6">
        <article className="rounded-2xl border border-neutral-800 bg-neutral-900/60 p-6">
          <div className="text-sm text-neutral-400">Oct 2025 · Art & Design Weekly</div>
          <h3 className="mt-1 font-semibold">“A soothing blend of emotion and geometry.”</h3>
          <p className="mt-2 text-neutral-300 text-sm">Kathy Bobeck’s new series walks the line between calm and wonder—perfect for modern homes and nurseries alike.</p>
        </article>
        <article className="rounded-2xl border border-neutral-800 bg-neutral-900/60 p-6">
          <div className="text-sm text-neutral-400">Sep 2025 · Customer Review</div>
          <h3 className="mt-1 font-semibold">“The colors are even better in person.”</h3>
          <p className="mt-2 text-neutral-300 text-sm">High-quality print and super soft blanket. Shipping was quick and the design is dreamy.</p>
        </article>
      </section>
      <section className="mt-10">
        <h2 className="text-2xl font-semibold">Have a feature or review?</h2>
        <p className="mt-2 text-neutral-300">Email us at <a className="underline" href="mailto:hello@soulfulbrushstudios.com">hello@soulfulbrushstudios.com</a>.</p>
      </section>
    </main>
  );
}