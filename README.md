# sheepsteak.github.io

This site uses React Router 8 Framework Mode with static pre-rendering.

## Local development

Use Node.js 26.

```sh
npm install
npm run dev
```

## Production build

```sh
npm run build
npm run preview
```

The static site is in `build/client`. The build makes one HTML page for each
Markdown post in `content/posts`, plus the home page, post list, About page,
RSS feed, and sitemap.
