import type { Metadata } from "next";
import { ThemeProvider } from "next-themes";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import PageBackground from "@/components/layout/PageBackground";
import AudioPlayer from "@/components/layout/AudioPlayer";
import { BgmProvider } from "@/context/BgmContext";
import { SITE } from "@/lib/constants";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: SITE.name,
    template: `%s | ${SITE.name}`,
  },
  icons: { icon: "/favicon.png" },
  description: SITE.description,
  openGraph: {
    title: SITE.name,
    description: SITE.description,
    type: "website",
    locale: "zh_CN",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="zh-CN"
      suppressHydrationWarning
      className="antialiased"
    >
      <body className="min-h-screen flex flex-col font-sans">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <BgmProvider>
            <PageBackground />
            <Header />
            <main className="flex-1 relative z-10">{children}</main>
            <Footer />
            <AudioPlayer />
          </BgmProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
