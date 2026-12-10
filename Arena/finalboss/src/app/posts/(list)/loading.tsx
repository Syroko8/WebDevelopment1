export default function PostsLoading() {
  return (
    <div className="space-y-4">
      <p className="text-sm text-zinc-500">Loading posts...</p>
      {[1, 2, 3].map((item) => (
        <div
          key={item}
          className="animate-pulse rounded-lg border border-zinc-200 bg-white p-5"
        >
          <div className="h-5 w-1/3 rounded bg-zinc-200" />
          <div className="mt-2 h-3 w-24 rounded bg-zinc-100" />
          <div className="mt-4 h-4 w-full rounded bg-zinc-100" />
          <div className="mt-2 h-4 w-2/3 rounded bg-zinc-100" />
        </div>
      ))}
    </div>
  );
}
