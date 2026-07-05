import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import { Toaster } from "sonner";
import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Naveenkumar Kancherla — Software Engineer",
    template: "%s · Naveenkumar Kancherla",
  },
  description:
    "Software Engineer at Shipsy building high-performance Warehouse Management System (WMS) software with Angular, Ionic and Django. Portfolio, projects, and experience.",
  keywords: [
    "Naveenkumar Kancherla",
    "Software Engineer",
    "Shipsy",
    "Angular",
    "WMS",
    "Supply Chain",
    "Frontend Engineer",
    "Portfolio",
  ],
  authors: [{ name: "Naveenkumar Kancherla" }],
  openGraph: {
    title: "Naveenkumar Kancherla — Software Engineer",
    description:
      "Building high-performance supply chain software — one clean commit at a time.",
    type: "website",
    url: siteUrl,
  },
  twitter: {
    card: "summary_large_image",
    title: "Naveenkumar Kancherla — Software Engineer",
    description:
      "Building high-performance supply chain software — one clean commit at a time.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7fafc" },
    { media: "(prefers-color-scheme: dark)", color: "#070b14" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} h-full`}
    >
      <body className="min-h-full font-sans">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Toaster
            position="bottom-right"
            toastOptions={{ className: "!font-sans" }}
            richColors
          />
        </ThemeProvider>
      </body>
    </html>
  );
}
