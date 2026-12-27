import { getPosts } from "../site-data";

const siteUrl = "https://chrisshepherd.me";

export async function loader() {
  const posts = await getPosts();
  const latestPostDate = new Date(
    posts[0]?.[1].published ?? new Date().toISOString(),
  ).toUTCString();
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>Chris Shepherd's Blog</title>
    <link>${siteUrl}</link>
    <description>I'm a software engineer from the UK writing about React, Node.js, gaming, and the web.</description>
    <language>en-GB</language>
    <pubDate>${latestPostDate}</pubDate>
    <lastBuildDate>${latestPostDate}</lastBuildDate>
${posts
  .map(([slug, post]) => {
    const url = `${siteUrl}/posts/${slug}`;
    return `    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${url}</link>
      <pubDate>${new Date(post.published).toUTCString()}</pubDate>
      <guid isPermaLink="true">${url}</guid>
    </item>`;
  })
  .join("\n")}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
    },
  });
}

function escapeXml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}
