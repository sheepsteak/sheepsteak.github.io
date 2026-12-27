import { Link, useLoaderData } from "react-router";

import { getPosts } from "../site-data";

export async function loader() {
  return { posts: await getPosts() };
}

export function meta() {
  return [{ title: "Chris Shepherd - Posts" }];
}

export default function Posts() {
  const { posts } = useLoaderData<typeof loader>();

  return (
    <main className="mx-auto max-w-6xl px-4 pb-16 md:px-8">
      <header className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-border-strong py-16">
        <div>
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-highlight">
            Notes from the web
          </p>
          <h1 className="text-6xl font-black tracking-[-0.06em] sm:text-8xl">
            Posts
          </h1>
        </div>
        <p className="max-w-sm text-lg leading-relaxed">
          Writing about software, the web, and things I enjoy.
        </p>
      </header>
      <ol>
        {posts.map(([slug, post], index) => (
          <li
            className="grid gap-4 border-b border-border/50 py-8 sm:grid-cols-[3rem_1fr_10rem] sm:items-baseline"
            key={slug}>
            <span className="font-mono text-sm">
              {String(index + 1).padStart(2, "0")}
            </span>
            <div>
              <Link
                className="text-2xl font-bold leading-tight hover:text-highlight hover:underline sm:text-3xl"
                to={`/posts/${slug}`}>
                {post.title}
              </Link>
              {post.intro && (
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                  {post.intro}
                </p>
              )}
            </div>
            <time
              className="text-xs font-bold uppercase tracking-wide text-highlight"
              dateTime={post.published}>
              {new Date(post.published).toLocaleDateString("en-gb", {
                day: "numeric",
                month: "short",
                year: "numeric",
              })}
            </time>
          </li>
        ))}
      </ol>
    </main>
  );
}
