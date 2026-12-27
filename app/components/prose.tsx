import type { FC } from "react";

interface Props {
  children: string;
}

export const Prose: FC<Props> = ({ children }) => (
  <article
    className="prose max-w-full lg:prose-lg xl:prose-xl prose-headings:text-balance prose-blockquote:border-primary [&_pre_code]:rounded-md"
    dangerouslySetInnerHTML={{ __html: children }}
  />
);
