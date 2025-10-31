export default function Privacy() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-16">
      <h1 className="text-3xl font-semibold">Privacy Policy</h1>
      <p className="mt-4 text-neutral-300">
        We respect your privacy. This site links to external storefronts (Shopify / Printify) for checkout, where their privacy policies apply.
        We do not collect payment information on this site.
      </p>
      <h2 className="mt-8 text-xl font-semibold">What we collect</h2>
      <ul className="mt-2 list-disc list-inside text-neutral-300 space-y-1">
        <li>Basic analytics such as page views and outbound link clicks.</li>
        <li>Messages you send via the contact form (email + message).</li>
      </ul>
      <h2 className="mt-8 text-xl font-semibold">Contact</h2>
      <p className="mt-2 text-neutral-300">Questions? Email us at hello@soulfulbrushstudios.com.</p>
      <p className="mt-8 text-sm text-neutral-500">Last updated: October 30, 2025</p>
    </main>
  );
}