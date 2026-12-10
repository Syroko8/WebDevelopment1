export type Post = {
  id: string;
  subject: string;
  content: string;
  createdAt: string;
};

const initialPosts: Post[] = [
  {
    id: "1",
    subject: "Welcome to the Mini Blog",
    content:
      "This lightweight blog runs on Next.js 16 with the App Router, Server Components, and TypeScript. Posts live in memory on the server so you can create, read, and delete entries right away.",
    createdAt: "2026-12-08T09:30:00.000Z",
  },
  {
    id: "2",
    subject: "Server Components vs. Client Leaves",
    content:
      "Keeping layouts and pages as Server Components keeps the JavaScript bundle small. Only interactive leaves like forms, delete buttons, and error boundaries need the 'use client' directive.",
    createdAt: "2026-12-09T14:15:00.000Z",
  },
  {
    id: "3",
    subject: "Async Params in Next.js 16",
    content:
      "Dynamic route segments receive params as a Promise in both pages and Route Handlers. Awaiting params ensures metadata, data fetching, and 404 handling work reliably.",
    createdAt: "2026-12-10T11:00:00.000Z",
  },
];

const globalForPosts = globalThis as typeof globalThis & {
  __posts?: Post[];
};

// Share one in-memory array across Server Components and Route Handlers.
function getStore(): Post[] {
  if (!globalForPosts.__posts) {
    globalForPosts.__posts = [...initialPosts];
  }
  return globalForPosts.__posts;
}

export function getPosts(): Post[] {
  return getStore();
}

export function getPostById(id: string): Post | undefined {
  return getStore().find((post) => post.id === id);
}

export function createPost(subject: string, content: string): Post {
  const post: Post = {
    id: Date.now().toString(),
    subject,
    content,
    createdAt: new Date().toISOString(),
  };
  getStore().unshift(post);
  return post;
}

export function deletePost(id: string): boolean {
  const posts = getStore();
  const index = posts.findIndex((post) => post.id === id);
  if (index === -1) {
    return false;
  }
  posts.splice(index, 1);
  return true;
}
