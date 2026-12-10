import { NextResponse } from "next/server";
import { createPost, getPosts } from "@/lib/posts";

export async function GET() {
  return NextResponse.json(getPosts(), { status: 200 });
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Subject and content are required" },
      { status: 400 }
    );
  }

  const subject =
    typeof (body as { subject?: unknown })?.subject === "string"
      ? (body as { subject: string }).subject.trim()
      : "";
  const content =
    typeof (body as { content?: unknown })?.content === "string"
      ? (body as { content: string }).content.trim()
      : "";

  if (!subject || !content) {
    return NextResponse.json(
      { error: "Subject and content are required" },
      { status: 400 }
    );
  }

  const post = createPost(subject, content);
  return NextResponse.json(post, { status: 201 });
}
