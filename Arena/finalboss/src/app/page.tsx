import Link from "next/link";

export default function HomePage() {
  return (
    <section className="rounded-lg border border-zinc-200 bg-white p-8">
      <h1 className="text-3xl font-semibold tracking-tight text-zinc-900">
        Minimal Mini Blog
      </h1>
      <p className="mt-3 text-base leading-relaxed text-zinc-600">
        A clean, lightweight publishing space built with Next.js 16 App Router,
        Server Components, and TypeScript. Browse existing notes, read individual
        entries, or publish and remove posts through the built-in REST API.
      </p>
      <div className="mt-6">
        <Link
          href="/posts"
          className="inline-block rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800"
        >
          Browse posts
        </Link>
      </div>
    </section>
  );
}
