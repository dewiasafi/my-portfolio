import type { Metadata } from "next";
import "./globals.css";


export const metadata: Metadata = {
  title: "Dewi — Frontend Developer",
  description:
    "Frontend Developer with experience building, maintaining, and optimizing web applications.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
    >
      <body className="min-h-full flex flex-col bg-back">{children}</body>
    </html>
  );
}
