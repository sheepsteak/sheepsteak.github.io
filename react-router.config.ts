import type { Config } from "@react-router/dev/config";

import { readdir } from "node:fs/promises";
import path from "node:path";

export default {
  async prerender() {
    const postFiles = await readdir("./content/posts");
    const postPaths = postFiles
      .filter((file) => file.endsWith(".md"))
      .map((file) => `/posts/${path.basename(file, ".md")}`);

    return [
      "/",
      "/about",
      "/posts",
      "/404",
      "/feed/index.xml",
      "/sitemap.xml",
      ...postPaths,
    ];
  },
  ssr: false,
} satisfies Config;
