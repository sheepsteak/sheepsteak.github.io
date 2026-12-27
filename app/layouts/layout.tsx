import { Footer } from "../components/footer";
import { Header } from "../components/header";
import { ThemeProvider, useSiteTheme } from "../contexts/theme";

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <SiteLayout>{children}</SiteLayout>
    </ThemeProvider>
  );
}

function SiteLayout({ children }: { children: React.ReactNode }) {
  const { chooseTheme, preference } = useSiteTheme();

  return (
    <div className="flex flex-1 flex-col bg-background text-foreground">
      <Header chooseTheme={chooseTheme} preference={preference} />
      <div className="flex-1">{children}</div>
      <Footer />
    </div>
  );
}
