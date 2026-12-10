import type { Metadata } from "next";
import Link from "next/link";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import type { Post } from "@/lib/posts";
import DeletePostButton from "@/components/DeletePostButton";

export const dynamic = "force-dynamic";

type Props = {
  params: Promise<{ slug: string }>;
};

async function getBaseUrl(): Promise<string> {
  const headerList = await headers();
  const host = headerList.get("host");
  const proto = headerList.get("x-forwarded-proto") ?? "http";
  return host ? `${proto}://${host}` : "http://localhost:3000";
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const baseUrl = await getBaseUrl();
  const res = await fetch(`${baseUrl}/api/posts/${encodeURIComponent(slug)}`, {
    cache: "no-store",
  });

  if (!res.ok) {
    return { title: "Post not found" };
  }

  const post: Post = await res.json();
  return { title: post.subject };
}

export default async function PostDetailPage({ params }: Props) {
  const { slug } = await params;
  const baseUrl = await getBaseUrl();
  const res = await fetch(`${baseUrl}/api/posts/${encodeURIComponent(slug)}`, {
    cache: "no-store",
  });

  if (res.status === 404) {
    notFound();
  }

  if (!res.ok) {
    throw new Error("Failed to fetch post");
  }

  const post: Post = await res.json();

  return (
    <article className="rounded-lg border border-zinc-200 bg-white p-6">
      <div className="border-b border-zinc-100 pb-4">
        <h2 className="text-2xl font-semibold tracking-tight text-zinc-900">
          {post.subject}
        </h2>
        <time
          dateTime={post.createdAt}
          className="mt-2 block text-xs text-zinc-500"
        >
          {new Date(post.createdAt).toLocaleString("en-US", {
            year: "numeric",
            month: "short",
            day: "numeric",
            hour: "2-digit",
            minute: "2-digit",
          })}
        </time>
      </div>
      <p className="mt-5 whitespace-pre-wrap text-base leading-relaxed text-zinc-700">
        {post.content}
      </p>
      <div className="mt-8 flex items-center justify-between border-t border-zinc-100 pt-4">
        <Link
          href="/posts"
          className="text-sm font-medium text-zinc-600 hover:text-zinc-900"
        >
          &larr; Back to posts
        </Link>
        <DeletePostButton id={post.id} redirectToList />
      </div>
    </article>
  );
}
