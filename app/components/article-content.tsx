import { usePostHog } from "@posthog/react";

export function ArticleContent({ children }: { children: string }) {
  const posthog = usePostHog();

  function handleClick(event: React.MouseEvent<HTMLElement>) {
    if (!(event.target instanceof Element)) return;
    const anchor = event.target.closest("a");
    if (!anchor?.href) return;
    const url = new URL(anchor.href, window.location.href);
    if (url.origin === window.location.origin) return;
    posthog.capture("outbound_link_clicked", {
      link_domain: url.hostname,
      link_url: url.origin + url.pathname,
      page_path: window.location.pathname,
    });
  }

  function handleCopy(event: React.ClipboardEvent<HTMLElement>) {
    if (!(event.target instanceof Element)) return;
    if (!event.target.closest("pre")) return;
    posthog.capture("code_sample_copied", {
      page_path: window.location.pathname,
    });
  }

  return (
    // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-noninteractive-element-interactions
    <article
      className="prose max-w-4xl lg:prose-lg xl:prose-xl [[data-theme=dark]_&]:prose-invert prose-headings:text-balance prose-headings:text-foreground prose-p:text-foreground prose-a:text-link prose-blockquote:border-border-strong prose-strong:text-foreground prose-li:text-foreground prose-li:marker:text-link"
      dangerouslySetInnerHTML={{ __html: children }}
      onClick={handleClick}
      onCopy={handleCopy}
    />
  );
}
