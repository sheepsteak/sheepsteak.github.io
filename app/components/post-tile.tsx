import type { FC } from "react";

import { Link } from "react-router";

import { Prose } from "./prose";

interface Props {
  intro: null | string;
  published: string;
  slug: string;
  title: string;
}

const PostTile: FC<Props> = ({ intro, published, slug, title }) => (
  <div>
    <Link className="hover:underline" to={`/posts/${slug}`}>
      <h3 className="text-balance text-xl font-medium sm:text-2xl lg:text-3xl">
        {title}
      </h3>
    </Link>
    <time
      className="mt-3 inline-block text-xs uppercase text-muted-foreground sm:text-sm lg:text-base"
      dateTime={published}>
      {new Date(published).toLocaleDateString("en-gb", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })}
    </time>
    {intro && (
      <div className="mt-3">
        <Prose>{intro}</Prose>
      </div>
    )}
    <div className="prose mt-3 lg:prose-lg xl:prose-xl">
      <Link to={`/posts/${slug}`}>Read More</Link>
    </div>
  </div>
);

export { PostTile };
