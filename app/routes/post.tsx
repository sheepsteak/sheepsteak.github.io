import { useLoaderData } from "react-router";
import { Content } from "../../src/components/content";
import { Layout } from "../../src/components/layout";
import { Prose } from "../../src/components/prose";
import { getPost } from "../site-data";
import type { Route } from "./+types/post";

export async function loader({ params }: Route.LoaderArgs) {
  if (!params.slug) {
    throw new Response("Not found", { status: 404 });
  }

  return getPost(params.slug);
}

export function meta({ loaderData }: Route.MetaArgs) {
  return [{ title: `Chris Shepherd - ${loaderData?.title ?? "Post"}` }];
}

export default function Post() {
  const { content, published, title } = useLoaderData<typeof loader>();

  return (
    <Layout
      subtitle={
        <p className="font-bold uppercase max-md:text-sm">
          <time dateTime={published}>
            {new Date(published).toLocaleDateString("en-gb", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </time>
        </p>
      }
      title={title}>
      <Content>
        <Prose>{content}</Prose>
      </Content>
    </Layout>
  );
}
