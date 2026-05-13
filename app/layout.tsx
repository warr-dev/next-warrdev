import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Warren Dalawampu | Full-Stack Developer",
  description:
    "Portfolio of Warren Dalawampu, a backend-focused full-stack developer building scalable web platforms, integrations, and production systems.",
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
