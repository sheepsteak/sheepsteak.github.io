import { useLoaderData } from "react-router";
import { Content } from "../../src/components/content";
import { Layout } from "../../src/components/layout";
import { Prose } from "../../src/components/prose";
import { getAboutPage } from "../site-data";
import type { Route } from "./+types/about";

export async function loader() {
  return getAboutPage();
}

export function meta({ loaderData }: Route.MetaArgs) {
  return [{ title: `Chris Shepherd - ${loaderData?.title ?? "About"}` }];
}

export default function About() {
  const { content, title } = useLoaderData<typeof loader>();

  return (
    <Layout title={title}>
      <Content>
        <Prose>{content}</Prose>
      </Content>
    </Layout>
  );
}
