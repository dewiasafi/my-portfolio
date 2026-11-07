import type { Metadata } from "next";
import "./globals.css";
import { getProfile } from "@/lib/portfolio-data";

export function generateMetadata(): Metadata {
  const profile = getProfile();
  return {
    title: `${profile.name} — ${profile.role}`,
    description: profile.heroDescription,
    keywords: [
      "Frontend Developer",
      "React",
      "TypeScript",
      "Next.js",
      "Web Development",
      "Portfolio",
      profile.name,
    ],
    authors: [{ name: profile.name }],
    openGraph: {
      title: `${profile.name} — ${profile.role}`,
      description: profile.heroDescription,
      type: "website",
      locale: "en_US",
    },
  };
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="min-h-screen flex flex-col bg-background text-foreground antialiased selection:bg-rose selection:text-foreground">
        {children}
      </body>
    </html>
  );
}
