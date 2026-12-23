import { useLoaderData } from "react-router";
import { Content } from "../../src/components/content";
import { Layout } from "../../src/components/layout";
import { PostTile } from "../../src/components/post-tile";
import { getPosts } from "../site-data";

export async function loader() {
  return { posts: await getPosts() };
}

export function meta() {
  return [{ title: "Chris Shepherd - Posts" }];
}

export default function Posts() {
  const { posts } = useLoaderData<typeof loader>();

  return (
    <Layout title="Posts">
      <Content>
        <ul className="space-y-8">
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
