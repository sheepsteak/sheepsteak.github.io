import { useLoaderData } from "react-router";
import { Content } from "../../src/components/content";
import { Layout } from "../../src/components/layout";
import { PostTile } from "../../src/components/post-tile";
import { getPosts } from "../site-data";

export async function loader() {
  return { posts: (await getPosts()).slice(0, 5) };
}

export function meta() {
  return [{ title: "Chris Shepherd - Home" }];
}

export default function Home() {
  const { posts } = useLoaderData<typeof loader>();

  return (
    <Layout
      subtitle={
        <p className="text-xl">
          I&apos;m a software engineer from the UK writing about React, Node.js,
          gaming, and the web.
        </p>
      }
      title="Hi! I'm Chris.">
      <Content>
        <h2 className="text-balance text-3xl font-bold sm:text-4xl lg:text-5xl">
          Recent posts
        </h2>
        <ul className="mt-8 space-y-8">
          {posts.map(([slug, post]) => (
            <li key={slug}>
              <PostTile
                intro={post.intro}
                published={post.published}
                slug={slug}
                title={post.title}
              />
            </li>
          ))}
        </ul>
      </Content>
    </Layout>
  );
}
