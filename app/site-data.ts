import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { markdownToHTML } from "../src/markdown";

export interface Post {
  intro: string | null;
  published: string;
  title: string;
}

export interface PostContent extends Post {
  content: string;
}

interface MarkdownPost {
  filename: string;
  content: string;
}

const postsDirectory = path.resolve("content/posts");

async function readMarkdownPosts(): Promise<MarkdownPost[]> {
  const filenames = await readdir(postsDirectory);
  const markdownFiles = filenames.filter((filename) =>
    filename.endsWith(".md"),
  );

  return Promise.all(
    markdownFiles.map(async (filename) => ({
      filename,
      content: await readFile(path.join(postsDirectory, filename), "utf8"),
    })),
  );
}

function requiredString(
  value: unknown,
  field: string,
  filename: string,
): string {
  if (typeof value !== "string") {
    throw new Error(`Missing ${field} in ${filename}`);
  }

  return value;
}

export async function getPosts(): Promise<[string, Post][]> {
  const source = await readMarkdownPosts();
  const posts = await Promise.all(
    source.map(async ({ content, filename }) => {
      const result = await markdownToHTML(content);

      if (!result.ok) {
        throw new Error(`Failed to process ${filename}`, {
          cause: result.error,
        });
      }

      const intro = result.data.intro;
      if (intro != null && typeof intro !== "string") {
        throw new Error(`Invalid intro in ${filename}`);
      }

      return [
        path.basename(filename, ".md"),
        {
          intro: intro ?? null,
          published: new Date(
            requiredString(result.data.published, "published date", filename),
          ).toISOString(),
          title: requiredString(result.data.title, "title", filename),
        },
      ] as [string, Post];
    }),
  );

  return posts.sort(
    (left, right) =>
      new Date(right[1].published).getTime() -
      new Date(left[1].published).getTime(),
  );
}

export async function getPost(slug: string): Promise<PostContent> {
  const filename = `${slug}.md`;
  let source: string;

  try {
    source = await readFile(path.join(postsDirectory, filename), "utf8");
  } catch (error) {
    if (
      typeof error === "object" &&
      error != null &&
      "code" in error &&
      error.code === "ENOENT"
    ) {
      throw new Response("Post not found", { status: 404 });
    }

    throw error;
  }

  const result = await markdownToHTML(source);

  if (!result.ok) {
    throw new Error(`Failed to process ${filename}`, {
      cause: result.error,
    });
  }

  return {
    content: result.html,
    intro: null,
    published: new Date(
      requiredString(result.data.published, "published date", filename),
    ).toISOString(),
    title: requiredString(result.data.title, "title", filename),
  };
}

export async function getAboutPage() {
  const filename = "about.md";
  const source = await readFile(
    path.resolve("content/pages", filename),
    "utf8",
  );
  const result = await markdownToHTML(source);

  if (!result.ok) {
    throw new Error(`Failed to process ${filename}`, {
      cause: result.error,
    });
  }

  return {
    content: result.html,
    title: requiredString(result.data.title, "title", filename),
  };
}
