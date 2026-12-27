import { getPosts } from "../site-data";

const siteUrl = "https://chrisshepherd.me";

export async function loader() {
  const posts = await getPosts();
  const currentDate = new Date().toISOString().split("T")[0];
  const pages = [
    { lastmod: currentDate, url: `${siteUrl}/` },
    { lastmod: currentDate, url: `${siteUrl}/about` },
    { lastmod: currentDate, url: `${siteUrl}/posts` },
    ...posts.map(([slug, post]) => ({
      lastmod: post.published.split("T")[0],
      url: `${siteUrl}/posts/${slug}`,
    })),
  ].sort((left, right) => left.url.localeCompare(right.url));

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages
  .map(
    ({ lastmod, url }) => `  <url>
    <loc>${url}</loc>
    <lastmod>${lastmod}</lastmod>
  </url>`,
  )
  .join("\n")}
</urlset>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
    },
  });
}
