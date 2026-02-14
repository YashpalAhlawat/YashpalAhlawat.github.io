import type { Metadata } from "next";
import { IBM_Plex_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { AppChrome } from "@/components/AppChrome";

const display = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
});

const mono = IBM_Plex_Mono({
  variable: "--font-code",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Yashpal Ahlawat | Lead Engineer",
  description:
    "Lead Engineer building agentic platforms and high-scale backend systems across Python, distributed systems, and applied AI.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Yashpal Ahlawat | Lead Engineer",
    description:
      "Lead Engineer building agentic platforms and high-scale backend systems across Python, distributed systems, and applied AI.",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Yashpal Ahlawat | Lead Engineer",
    description:
      "Lead Engineer building agentic platforms and high-scale backend systems across Python, distributed systems, and applied AI.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${display.variable} ${mono.variable} antialiased`}
      >
        <AppChrome>{children}</AppChrome>
      </body>
    </html>
  );
}
