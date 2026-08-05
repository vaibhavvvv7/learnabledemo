import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LearnAble — Inclusive Homeschooling Platform for All Abilities",
  description:
    "LearnAble is an inclusive, AI-powered homeschooling platform designed for children of all abilities, including visual, hearing, cognitive, developmental, and physical disabilities.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="standard" data-font="standard">
      <body className="antialiased selection:bg-indigo-500 selection:text-white">
        {children}
      </body>
    </html>
  );
}
