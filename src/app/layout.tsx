import type { Metadata } from "next";
import { ThemeProvider } from "next-themes";
import { AnimationProvider } from "./providers/animation-provider";
import { SmoothScroll } from "./providers/smooth-scroll";
import "@fontsource-variable/inter";
import "lenis/dist/lenis.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tashev Shahzodbek — Full-stack Developer",
  description: "Fullstack-разработчик из Ташкента. Проекты для Splay, Центра исламской цивилизации, STV, Humo Documentary, Neovex и Elite Level Renovation, опыт работы и контакты.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ru" className="antialiased" suppressHydrationWarning>
      <body>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false} disableTransitionOnChange>
          <AnimationProvider>
            <SmoothScroll />
            {children}
          </AnimationProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
