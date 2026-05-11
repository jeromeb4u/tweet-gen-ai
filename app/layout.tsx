import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "TweetGenAI - Tweets that travel. Every day.",
  description:
    "Generate viral tweet drafts, threads, and hashtag bundles from any topic — in seconds. Built for creators who post daily without burning out.",
  keywords: ["tweet generator", "twitter AI", "content creation", "social media automation"],
  openGraph: {
    title: "TweetGenAI - Tweets that travel. Every day.",
    description: "Generate viral tweet drafts, threads, and hashtag bundles from any topic — in seconds.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}