import { useSiteTheme } from "../contexts/theme";

export function ArticleContent({ children }: { children: string }) {
  const { dark } = useSiteTheme();

  return (
    <article
      className={`prose max-w-4xl lg:prose-lg xl:prose-xl prose-headings:text-balance prose-headings:text-foreground prose-p:text-foreground prose-a:text-link prose-blockquote:border-border-strong prose-strong:text-foreground prose-li:text-foreground prose-li:marker:text-link ${
        dark ? "prose-invert" : ""
      }`}
      dangerouslySetInnerHTML={{ __html: children }}
    />
  );
}
