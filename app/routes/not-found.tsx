import { Link } from "react-router";
import { Content } from "../../src/components/content";
import { Layout } from "../../src/components/layout";

export function meta() {
  return [{ title: "Chris Shepherd - Page not found" }];
}

export default function NotFound() {
  return (
    <Layout title="Page not found">
      <Content>
        <p>
          This page does not exist. Return to the <Link to="/">home page</Link>.
        </p>
      </Content>
    </Layout>
  );
}
