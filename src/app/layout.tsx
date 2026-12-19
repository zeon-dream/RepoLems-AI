import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "RepoLens AI — Understand any codebase",
  description:
    "A local-first developer tool designed to help you explore unfamiliar codebases, understand dependencies, and find a safe place to start.",
  applicationName: "RepoLens AI",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
