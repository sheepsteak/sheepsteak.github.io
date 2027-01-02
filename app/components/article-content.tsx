export function ArticleContent({ children }: { children: string }) {
  return (
    <article
      className="prose max-w-4xl lg:prose-lg xl:prose-xl [[data-theme=dark]_&]:prose-invert prose-headings:text-balance prose-headings:text-foreground prose-p:text-foreground prose-a:text-link prose-blockquote:border-border-strong prose-strong:text-foreground prose-li:text-foreground prose-li:marker:text-link"
      dangerouslySetInnerHTML={{ __html: children }}
    />
  );
}
