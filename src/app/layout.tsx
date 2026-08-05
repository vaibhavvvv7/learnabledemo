import type { Metadata } from "next";
import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";

export const metadata: Metadata = {
  title: "LearnAble | Empowering Every Child to Learn Their Way",
  description:
    "An inclusive, AI-powered homeschooling platform designed for children of all abilities.",
  keywords: ["inclusive education", "homeschooling", "accessible learning", "LearnAble"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
