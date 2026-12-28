import type { Metadata } from "next";
import { ThemeProvider } from "next-themes";
import { AnimationProvider } from "./providers/animation-provider";
import { SmoothScroll } from "./providers/smooth-scroll";
import { siteUrl } from "./site-url";
import { ContentProvider } from "@/shared/content/live";
import "@fontsource-variable/inter";
import "lenis/dist/lenis.css";
import "./globals.css";
import "./page-transition.css";

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: "Tashev Shahzodbek — Full-stack Developer",
  description: "Fullstack-разработчик из Ташкента. Проекты для Splay, Центра исламской цивилизации, STV, Humo Documentary, Neovex и Elite Level Renovation, опыт работы и контакты.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // Keep a viewport-sized snapshot when React transitions the header separately.
    <html lang="ru" className="antialiased" style={{ viewTransitionName: "root" }} suppressHydrationWarning>
      <body>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false} disableTransitionOnChange>
          <AnimationProvider>
            <SmoothScroll />
            <ContentProvider>{children}</ContentProvider>
          </AnimationProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
