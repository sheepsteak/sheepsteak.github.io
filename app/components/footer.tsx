export function Footer() {
  return (
    <footer className="shrink-0 border-t-2 border-border-strong">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-8 text-sm md:px-8">
        <span>© 2024 Chris Shepherd</span>
        <nav
          aria-label="Social links"
          className="flex gap-4 font-semibold text-muted-foreground">
          <a href="https://twitter.com/chrisjshepherd">Twitter</a>
          <a href="https://github.com/sheepsteak">GitHub</a>
          <a href="http://feeds.feedburner.com/chrisshepherd">RSS</a>
        </nav>
      </div>
    </footer>
  );
}
