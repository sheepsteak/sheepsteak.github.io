import { useLoaderData } from "react-router";

import type { Route } from "./+types/about";

import { ArticleContent } from "../components/article-content";
import { getAboutPage } from "../site-data";

export default function About() {
  const { content, title } = useLoaderData<typeof loader>();

  return (
    <main className="mx-auto max-w-6xl px-4 pb-16 md:px-8">
      <header className="border-b-2 border-border-strong py-16">
        <p className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-highlight">
          A little about me
        </p>
        <h1 className="text-6xl font-black tracking-[-0.06em] sm:text-8xl">
          {title}
        </h1>
      </header>
      <div className="py-8 md:py-16">
        <ArticleContent>{content}</ArticleContent>
      </div>
    </main>
  );
}

export async function loader() {
  return getAboutPage();
}

export function meta({ loaderData }: Route.MetaArgs) {
  return [{ title: `Chris Shepherd - ${loaderData?.title ?? "About"}` }];
}
