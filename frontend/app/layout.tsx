import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import Providers from "./providers";

export const metadata: Metadata = {
  title: "DeepResearch",
  description: "Distributed multi-agent research system",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        {/* one request per family: Fontshare answers a combined request with the first family only */}
        <link rel="stylesheet" href="https://api.fontshare.com/v2/css?f[]=clash-display@500&display=swap" />
        <link rel="stylesheet" href="https://api.fontshare.com/v2/css?f[]=general-sans@400,500,600&display=swap" />
      </head>
      <body>
        <Providers>
          <header className="mx-auto flex max-w-6xl items-center justify-between px-5 py-6">
            <Link href="/" className="font-display text-xl font-medium">
              DeepResearch
            </Link>
          </header>
          <main className="mx-auto max-w-6xl px-5 pb-20 pt-6">{children}</main>
        </Providers>
      </body>
    </html>
  );
}
