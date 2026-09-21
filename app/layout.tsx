import "./globals.css";
import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import { BootTerminal } from "@/components/boot-terminal";
import { BinaryRain } from "@/components/binary-rain";
import { CubeGrid } from "@/components/cube-grid";
import { Brand } from "@/components/brand";
import { Nav } from "@/components/nav";
import { ModeToggle } from "@/components/mode-toggle";
import { Footer } from "@/components/footer";
import { ScrollTop } from "@/components/scroll-top";
import {
  CommandPalette,
  TerminalTrigger,
  type PalettePost,
} from "@/components/command-palette";
import { publishedPosts } from "@/lib/posts";
import { site } from "@/content/data/site";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });

/**
 * The browser tab shows "0xSimaa" everywhere: `template` has no %s, so a page
 * that sets its own title still renders just the handle. Page `title` exports
 * therefore only feed internal metadata, never the tab.
 */
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "0xSimaa",
    template: "0xSimaa",
  },
  description: site.description,
  keywords: [
    "offensive security",
    "red team",
    "penetration testing",
    "mobile pentesting",
    "CTF",
    "cybersecurity",
    site.name,
    site.handle,
  ],
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  openGraph: {
    title: "0xSimaa",
    description: site.description,
    url: site.url,
    siteName: "0xSimaa",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "0xSimaa",
    description: site.description,
  },
  alternates: {
    canonical: "/",
    types: { "application/rss+xml": "/rss.xml" },
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F4FAF6" },
    { media: "(prefers-color-scheme: dark)", color: "#080D0C" },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Lean index for the terminal: only serializable metadata crosses the client
  // boundary, never the compiled MDX bodies.
  const palettePosts: PalettePost[] = publishedPosts().map((post) => ({
    id: post._id,
    title: post.title,
    slug: post.slug,
    slugAsParams: post.slugAsParams,
    date: post.date,
    description: post.description,
    category: post.category,
    tags: post.tags,
  }));

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${mono.variable}`}
    >
      <body className="min-h-screen bg-background font-sans text-foreground antialiased">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          {/* Fake terminal boot intro — plays once per browser session, then
              powers off with a CRT collapse to reveal the site underneath */}
          <BootTerminal />

          {/* Backdrop, bottom to top: cube lattice, then binary rain. Neither
              intercepts clicks; both persist across navigation. */}
          <CubeGrid className="pointer-events-none fixed inset-0 -z-20" />
          <BinaryRain className="pointer-events-none fixed inset-0 -z-10 opacity-25" />

          <div className="mx-auto max-w-5xl overflow-x-clip px-4 py-10">
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:relative focus:z-50 focus:mb-4 focus:inline-block focus:rounded focus:bg-accent focus:px-3 focus:py-2 focus:text-accent-foreground"
            >
              Skip to content
            </a>

            {/* Sticky glass header, so the backdrop scrolls beneath it */}
            <header className="sticky top-3 z-40 mb-10 flex items-center justify-between gap-3 rounded-xl border border-border/80 bg-background/75 px-4 py-3 shadow-lg shadow-black/5 backdrop-blur-md">
              <Brand />
              <div className="flex min-w-0 items-center gap-2 sm:gap-3">
                <Nav />
                <TerminalTrigger />
                <ModeToggle />
              </div>
            </header>

            {/* Each route owns its own width and typography: reading pages opt
                into `prose`, listing pages fill the wider shell. */}
            <main id="main-content">{children}</main>

            <Footer />
          </div>

          <CommandPalette posts={palettePosts} />
          <ScrollTop />
        </ThemeProvider>
      </body>
    </html>
  );
}
