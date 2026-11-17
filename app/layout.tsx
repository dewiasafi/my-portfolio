import type { Metadata } from "next";
import "./globals.css";
import { getProfile } from "@/lib/portfolio-data";
import { getSiteUrl } from "@/lib/site";

const OG_IMAGE = {
  url: "/assets/images/og-image.png",
  width: 1200,
  height: 630,
};

export function generateMetadata(): Metadata {
  const profile = getProfile();
  const title = `${profile.name} — ${profile.role}`;

  return {
    metadataBase: getSiteUrl(),
    title: {
      default: title,
      template: `%s — ${profile.name}`,
    },
    description: profile.description,
    applicationName: `${profile.name} Portfolio`,
    authors: [{ name: profile.name }],
    creator: profile.name,
    keywords: [
      "Frontend Developer",
      "React",
      "TypeScript",
      "Next.js",
      "Web Development",
      "Portfolio",
      profile.name,
    ],
    alternates: {
      canonical: "/",
    },
    openGraph: {
      type: "website",
      locale: "en_US",
      url: "/",
      siteName: `${profile.name} — Portfolio`,
      title,
      description: profile.description,
      images: [
        {
          ...OG_IMAGE,
          alt: `${profile.name} — ${profile.role}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: profile.description,
      images: [OG_IMAGE.url],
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
