import Link from "next/link";

export default function PostNotFound() {
  return (
    <div className="rounded-lg border border-zinc-200 bg-white p-8 text-center">
      <h2 className="text-xl font-semibold text-zinc-900">Post not found</h2>
      <p className="mt-2 text-sm text-zinc-600">
        This post may have been deleted or does not exist.
      </p>
      <div className="mt-6">
        <Link
          href="/posts"
          className="inline-block rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800"
        >
          Back to posts
        </Link>
      </div>
    </div>
  );
}
