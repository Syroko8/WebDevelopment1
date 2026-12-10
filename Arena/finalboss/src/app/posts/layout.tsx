export default function PostsLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <section className="space-y-6">
      <div className="border-b border-zinc-200 pb-4">
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-900">
          Blog Posts
        </h1>
        <p className="mt-1 text-sm text-zinc-600">
          Short notes served dynamically from the internal posts API.
        </p>
      </div>
      {children}
    </section>
  );
}
