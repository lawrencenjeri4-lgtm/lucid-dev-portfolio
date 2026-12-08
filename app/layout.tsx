import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import StructuredData from "@/components/StructuredData";

const siteUrl = "https://lucid.is-a.dev";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Lawrence Njeri | Lucid Dev — Developer & Builder",
    template: "%s | Lucid Dev",
  },
  description:
    "I'm Lawrence Njeri, a developer from Kenya building automation tools, bots, AI experiments, web applications and useful digital products.",
  keywords: [
    "Lawrence Njeri",
    "Lucid Dev",
    "developer Kenya",
    "software developer",
    "web development",
    "WhatsApp bots",
    "Telegram bots",
    "automation",
    "AI projects",
    "JavaScript",
    "Python",
  ],
  authors: [{ name: "Lawrence Njeri" }],
  creator: "Lawrence Njeri",
  publisher: "Lucid Dev",
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    url: siteUrl,
    title: "Lawrence Njeri | Lucid Dev",
    description:
      "Developer building automation, bots, AI experiments and web experiences.",
    siteName: "Lucid Dev",
    images: [{ url: "/og-card.svg", width: 1200, height: 630, alt: "Lawrence Njeri — Lucid Dev" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Lawrence Njeri | Lucid Dev",
    description:
      "Developer building automation, bots, AI experiments and web experiences.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <StructuredData />
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
