import { useLoaderData } from "react-router";

import type { Route } from "./+types/post";

import { ArticleContent } from "../components/article-content";
import { getPost } from "../site-data";

export async function loader({ params }: Route.LoaderArgs) {
  if (!params.slug) {
    throw new Response("Not found", { status: 404 });
  }

  return getPost(params.slug);
}

export function meta({ loaderData }: Route.MetaArgs) {
  return [{ title: `Chris Shepherd - ${loaderData?.title ?? "Post"}` }];
}

export default function Post() {
  const { content, published, title } = useLoaderData<typeof loader>();

  return (
    <main className="mx-auto max-w-6xl px-4 pb-16 md:px-8">
      <header className="border-b-2 border-border-strong py-16">
        <p className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-highlight">
          <time dateTime={published}>
            {new Date(published).toLocaleDateString("en-gb", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </time>
        </p>
        <h1 className="max-w-5xl text-5xl font-black leading-[0.95] tracking-[-0.06em] sm:text-7xl">
          {title}
        </h1>
      </header>
      <div className="py-8 md:py-16">
        <ArticleContent>{content}</ArticleContent>
      </div>
    </main>
  );
}
