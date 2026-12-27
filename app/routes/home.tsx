import { Link, useLoaderData } from "react-router";

import { getPosts } from "../site-data";

export default function Home() {
  const { posts } = useLoaderData<typeof loader>();
  return (
    <main className="mx-auto max-w-6xl px-4 pb-16 md:px-8">
      <section className="grid gap-8 border-b-2 border-border-strong py-16 md:grid-cols-[1.4fr_0.6fr] md:items-end">
        <div>
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-highlight">
            Software · the web · games
          </p>
          <h1 className="max-w-4xl text-6xl font-black leading-[0.9] tracking-[-0.07em] sm:text-8xl lg:text-9xl">
            Hi! I&apos;m <span className="text-highlight">Chris.</span>
          </h1>
        </div>
        <p className="max-w-sm border-l-2 border-highlight pl-4 text-lg leading-relaxed">
          I&apos;m a software engineer from the UK. I write about React,
          Node.js, gaming, and the web.
        </p>
      </section>
      <section className="py-8 md:py-16">
        <div className="mb-8 flex items-end justify-between border-b-2 border-border-strong pb-4">
          <h2 className="text-3xl font-black tracking-tight sm:text-5xl">
            Recent writing
          </h2>
          <Link
            className="text-sm font-bold text-highlight underline underline-offset-4"
            to="/posts">
            All posts
          </Link>
        </div>
        <ol>
          {posts.slice(0, 5).map(([slug, post], index) => (
            <li
              className="grid gap-2 border-b border-border/50 py-8 sm:grid-cols-[3rem_1fr_10rem] sm:items-baseline"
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
              <span className="text-xs font-bold uppercase tracking-wide text-highlight">
                <time dateTime={post.published}>
                  {new Date(post.published).toLocaleDateString("en-gb", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  })}
                </time>
              </span>
            </li>
          ))}
        </ol>
      </section>
    </main>
  );
}

export async function loader() {
  return { posts: (await getPosts()).slice(0, 5) };
}

export function meta() {
  return [{ title: "Chris Shepherd - Home" }];
}
