import { Outlet } from "react-router";

import { Layout } from "../layouts/layout";

export default function SiteLayout() {
  return (
    <Layout>
      <Outlet />
    </Layout>
  );
}
