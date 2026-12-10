import Link from "next/link";
import { headers } from "next/headers";
import type { Post } from "@/lib/posts";
import NewPostForm from "@/components/NewPostForm";
import DeletePostButton from "@/components/DeletePostButton";

export const dynamic = "force-dynamic";

async function getBaseUrl(): Promise<string> {
  const headerList = await headers();
  const host = headerList.get("host");
  const proto = headerList.get("x-forwarded-proto") ?? "http";
  return host ? `${proto}://${host}` : "http://localhost:3000";
}

export default async function PostsPage() {
  const baseUrl = await getBaseUrl();
  const res = await fetch(`${baseUrl}/api/posts`, { cache: "no-store" });

  if (!res.ok) {
    throw new Error("Failed to fetch posts");
  }

  const posts: Post[] = await res.json();

  if (posts.length === 0) {
    return (
      <div className="space-y-6">
        <NewPostForm />
        <p className="rounded-lg border border-dashed border-zinc-300 bg-white p-8 text-center text-sm text-zinc-500">
          No posts yet. Create the first one above.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <NewPostForm />
      <div className="space-y-4">
        {posts.map((post) => (
          <article
            key={post.id}
            className="rounded-lg border border-zinc-200 bg-white p-5 transition hover:border-zinc-300"
          >
            <div className="flex items-start justify-between gap-4">
              <Link href={`/posts/${post.id}`} className="min-w-0 flex-1">
                <h2 className="text-lg font-semibold text-zinc-900 hover:underline">
                  {post.subject}
                </h2>
                <time
                  dateTime={post.createdAt}
                  className="mt-1 block text-xs text-zinc-500"
                >
                  {new Date(post.createdAt).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                  })}
                </time>
                <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-zinc-600">
                  {post.content}
                </p>
              </Link>
              <DeletePostButton id={post.id} />
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
