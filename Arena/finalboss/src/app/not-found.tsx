import Link from "next/link";

export default function NotFound() {
  return (
    <section className="rounded-lg border border-zinc-200 bg-white p-8 text-center">
      <p className="text-sm font-medium text-zinc-500">404</p>
      <h1 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-900">
        Page not found
      </h1>
      <p className="mt-2 text-sm text-zinc-600">
        The page you are looking for does not exist or has been moved.
      </p>
      <div className="mt-6">
        <Link
          href="/"
          className="inline-block rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800"
        >
          Back to home
        </Link>
      </div>
    </section>
  );
}
